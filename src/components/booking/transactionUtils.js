export const BOOKING_LABELS = {
  requested: "Awaiting Pandit response", quoted: "Quote ready for review", held: "Temporary hold · not confirmed",
  expired: "Window expired", cancelled: "Cancelled", declined: "Declined by Pandit",
};

export function formatBookingTime(value) {
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit",
  }).format(date) + " IST" : "Time unavailable";
}

export function formatRupees(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(value));
}

export function indiaInputToISO(value) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) throw new Error("Choose a complete date and time in IST.");
  const date = new Date(`${value}:00+05:30`);
  if (!Number.isFinite(date.getTime()) || new Date(date.getTime() + 19800000).toISOString().slice(0, 16) !== value) {
    throw new Error("Choose a valid date and time.");
  }
  return date.toISOString();
}

export function safeReturnPath(value) {
  return typeof value === "string" && /^\/(?!\/)/.test(value) && !/[\\\r\n]/.test(value) ? value : "/profile";
}
