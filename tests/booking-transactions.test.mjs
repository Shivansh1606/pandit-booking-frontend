import test from "node:test";
import assert from "node:assert/strict";
import { BOOKING_LABELS, formatBookingTime, formatRupees, indiaInputToISO, safeReturnPath } from "../src/components/booking/transactionUtils.js";

test("booking input converts IST to an explicit UTC instant", () => {
  assert.equal(indiaInputToISO("2027-01-02T09:30"), "2027-01-02T04:00:00.000Z");
  assert.throws(() => indiaInputToISO("2027-02-30T09:30"));
  assert.throws(() => indiaInputToISO("2027-01-02T25:30"));
  assert.throws(() => indiaInputToISO(""));
});

test("money and schedules have explicit currency and timezone", () => {
  assert.match(formatRupees("2000.75"), /2,000\.75/);
  assert.match(formatBookingTime("2027-01-02T04:00:00Z"), /9:30.*IST/);
  assert.equal(formatBookingTime("not-a-date"), "Time unavailable");
});

test("login return URLs remain internal", () => {
  assert.equal(safeReturnPath("/bookings/abc"), "/bookings/abc");
  for (const value of ["https://example.invalid", "//example.invalid", "/\\example.invalid", "\n/evil", null]) {
    assert.equal(safeReturnPath(value), "/profile");
  }
});

test("temporary reservations are never labelled as confirmed ceremonies", () => {
  assert.match(BOOKING_LABELS.held, /not confirmed/);
  assert.equal(BOOKING_LABELS.confirmed, undefined);
});
