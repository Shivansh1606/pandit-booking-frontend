import test from "node:test";
import assert from "node:assert/strict";
import { todayInIndia, parsePlanDate, normaliseTime, formatPlanDate, formatPlanTime, validatePlan, createPlanCalendar, createPlanSummary } from "../src/components/booking/bookingUtils.js";
import { getInitials, validateUploadFile } from "../src/components/shared/formUtils.js";
import { createLocalPlan, getLocalPlanById } from "../src/services/localPlanService.js";

const plan = { id: "test-plan", pooja_type: "Hawan", date: "2026-08-28", time: "09:00" };
const now = new Date("2026-08-27T10:00:00Z");

test("dates are validated without rollover and use India's day boundary", () => {
  assert.equal(parsePlanDate("2026-02-30"), null);
  assert.equal(parsePlanDate(""), null);
  assert.ok(parsePlanDate("2028-02-29"));
  assert.equal(todayInIndia(new Date("2026-08-27T20:00:00Z")), "2026-08-28");
  assert.equal(formatPlanDate("oops"), "Date unavailable");
});

test("both current and legacy time formats render correctly", () => {
  assert.equal(normaliseTime("09:30 AM"), "09:30");
  assert.equal(normaliseTime("12:00 AM"), "00:00");
  assert.equal(normaliseTime("12:00 PM"), "12:00");
  assert.equal(normaliseTime("05:30 PM"), "17:30");
  assert.equal(normaliseTime("25:00"), null);
  assert.equal(normaliseTime("00:00 AM"), null);
  assert.equal(formatPlanTime("17:30"), "5:30 PM");
});

test("plan validation rejects unavailable services and past times", () => {
  assert.equal(validatePlan(plan, ["Hawan"], now), "");
  assert.match(validatePlan(plan, ["Vivah"], now), /Choose a service/);
  assert.match(validatePlan({ ...plan, date: "2026-08-27", time: "14:00" }, ["Hawan"], now), /future/);
  assert.match(validatePlan({ ...plan, date: "2026-02-30" }, ["Hawan"], now), /valid date/);
  assert.match(validatePlan({ ...plan, time: "" }, ["Hawan"], now), /preferred time/);
});

test("calendar exports the preferred IST time as a tentative UTC reminder", () => {
  const result = createPlanCalendar(plan, { name: "Example Pandit" }, now);
  assert.match(result, /DTSTART:20260828T033000Z/);
  assert.match(result, /DTSTAMP:20260827T100000Z/);
  assert.match(result, /STATUS:TENTATIVE/);
  assert.match(result, /TRANSP:TRANSPARENT/);
  assert.doesNotMatch(result, /DTEND/);
  assert.throws(() => createPlanCalendar({ ...plan, time: "bad" }, null), /valid date and time/);
});

test("calendar escapes injected lines and folds long Unicode safely", () => {
  const result = createPlanCalendar({ ...plan, pooja_type: "हवन".repeat(60) + ",;\nSTATUS:CONFIRMED" }, { name: "Example" }, now);
  assert.ok(result.split("\r\n").every((line) => Buffer.byteLength(line, "utf8") <= 75));
  const unfolded = result.replace(/\r\n /g, "");
  assert.match(unfolded, /\\,\\;\\nSTATUS:CONFIRMED/);
  assert.doesNotMatch(unfolded, /\r\nSTATUS:CONFIRMED/);
});

test("download summary remains explicitly unconfirmed without a public profile", () => {
  const result = createPlanSummary(plan, null);
  assert.match(result, /Not a confirmed booking/);
  assert.match(result, /Profile unavailable/);
  assert.match(result, /9:00 AM IST/);
});

test("uploads reject missing, empty, unsupported and oversized files", () => {
  assert.ok(validateUploadFile(null));
  assert.ok(validateUploadFile({ name: "identity.pdf", size: 0 }));
  assert.ok(validateUploadFile({ name: "identity.exe", size: 200 }));
  assert.ok(validateUploadFile({ name: "identity.pdf", size: 5 * 1024 * 1024 + 1 }));
  assert.equal(validateUploadFile({ name: "identity.PDF", size: 5 * 1024 * 1024 }), "");
  assert.equal(getInitials(" Example Pandit "), "EP");
});

test("private planner remains separate from account booking records and reads legacy plans", async () => {
  const previous = globalThis.window;
  const storage = new Map([["hawan-karao-bookings", JSON.stringify([{ ...plan, id: "legacy-plan" }])]]);
  globalThis.window = { localStorage: { getItem: (key) => storage.get(key) || null, setItem: (key, value) => { storage.set(key, value); } }, crypto: { randomUUID: () => "synthetic-test" } };
  try {
    assert.equal((await getLocalPlanById("legacy-plan")).pooja_type, "Hawan");
    const created = await createLocalPlan(plan);
    assert.equal(created.id, "plan-synthetic-test");
    assert.equal(created.record_type, "private_local_plan");
    assert.equal((await getLocalPlanById(created.id)).pooja_type, "Hawan");
    assert.equal(await getLocalPlanById("missing"), null);
    storage.set("hawan-karao-private-plans", "{broken");
    assert.equal(await getLocalPlanById("legacy-plan").then((saved) => saved.id), "legacy-plan");
  } finally {
    if (previous === undefined) delete globalThis.window;
    else globalThis.window = previous;
}
});
