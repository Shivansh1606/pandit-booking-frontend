export function todayInIndia(now = new Date()) {
  return new Date(now.getTime() + 330 * 60_000).toISOString().slice(0, 10);
}

export function parsePlanDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return null;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? null : date;
}

export function normaliseTime(value) {
  if (/^([01]\d|2[0-3]):[0-5]\d$/.test(value || "")) return value;
  const match = /^(0?[1-9]|1[0-2]):([0-5]\d) (AM|PM)$/i.exec(value || "");
  if (!match) return null;
  return `${String(Number(match[1]) % 12 + (match[3].toUpperCase() === "PM" ? 12 : 0)).padStart(2, "0")}:${match[2]}`;
}

export function formatPlanDate(value) {
  const date = parsePlanDate(value);
  return date ? new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date) : "Date unavailable";
}

export function formatPlanTime(value) {
  const time = normaliseTime(value);
  if (!time) return "Time unavailable";
  const [hour, minute] = time.split(":").map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour >= 12 ? "PM" : "AM"}`;
}

export function validatePlan({ pooja_type, date, time }, services, now = new Date()) {
  if (!Array.isArray(services) || !services.includes(pooja_type)) return "Choose a service offered by this Pandit Ji.";
  if (!parsePlanDate(date)) return "Choose a valid date for your puja.";
  const clock = normaliseTime(time);
  if (!clock) return "Choose your preferred time.";
  if (new Date(`${date}T${clock}:00+05:30`) <= now) return "Choose a future date and time (India Standard Time).";
  return "";
}

function escapeCalendarText(value) {
  return String(value || "").replaceAll("\\", "\\\\").replace(/\r\n|\r|\n/g, "\\n").replaceAll(";", "\\;").replaceAll(",", "\\,");
}

function calendarTimestamp(date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

// Fold by UTF-8 byte length so long names also import into calendar apps.
function foldCalendarLine(line) {
  let result = "";
  let width = 0;
  for (const character of line) {
    const bytes = new TextEncoder().encode(character).length;
    if (width + bytes > 75) { result += "\r\n "; width = 1; }
    result += character;
    width += bytes;
  }
  return result;
}

export function createPlanCalendar(plan, pandit, now = new Date()) {
  const time = normaliseTime(plan.time);
  if (!parsePlanDate(plan.date) || !time) throw new Error("This plan needs a valid date and time before it can be exported.");
  const starts = new Date(`${plan.date}T${time}:00+05:30`);
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Hawan Karao//Puja Planner//EN", "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT", `UID:${escapeCalendarText(plan.id)}@hawankarao`,
    `DTSTAMP:${calendarTimestamp(now)}`, `DTSTART:${calendarTimestamp(starts)}`,
    "STATUS:TENTATIVE", "TRANSP:TRANSPARENT",
    `SUMMARY:${escapeCalendarText(`Puja plan (not confirmed): ${plan.pooja_type}`)}`,
    `DESCRIPTION:${escapeCalendarText(`Personal reminder only. Not sent to or confirmed by ${pandit?.name || "Pandit Ji"}. Confirm availability, venue, samagri and fees separately. Preferred time: ${formatPlanTime(plan.time)} IST.`)}`,
    "END:VEVENT", "END:VCALENDAR",
  ].map(foldCalendarLine).join("\r\n") + "\r\n";
}

export function createPlanSummary(plan, pandit) {
  return ["HAWAN KARAO — SAVED PUJA PLAN", "Not a confirmed booking. Saved only on this device.", "", `Plan reference: ${plan.id}`, `Pandit Ji: ${pandit?.name || "Profile unavailable"}`, `Service: ${plan.pooja_type}`, `Preferred date: ${formatPlanDate(plan.date)}`, `Preferred time: ${formatPlanTime(plan.time)} IST`, `Pandit's service city: ${pandit?.location || "Not provided"}`, "", "Confirm availability, venue, samagri and fees with Pandit Ji. No payment has been collected through this planner."].join("\n");
}
