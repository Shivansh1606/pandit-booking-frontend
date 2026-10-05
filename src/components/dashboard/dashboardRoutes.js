export function dashboardPath(user) {
  return user?.has_pandit_profile ? "/pandit/dashboard" : "/customer/dashboard";
}

export function loginDestination(user, requestedPath) {
  if (typeof requestedPath === "string" && /^\/(?!\/)/.test(requestedPath) && !/[\\\r\n]/.test(requestedPath)) return requestedPath;
  return dashboardPath(user);
}

export function isPanditWorkspace(user, pathname, search = "") {
  if (!user?.has_pandit_profile) return false;
  return pathname.startsWith("/pandit/") || pathname === "/register-as-pandit" ||
    (pathname === "/profile" && new URLSearchParams(search).get("workspace") !== "customer") ||
    (pathname.startsWith("/bookings") && new URLSearchParams(search).get("role") === "pandit");
}

export function bookingDetailPath(bookingId, mode) {
  return `/bookings/${encodeURIComponent(bookingId)}${mode === "pandit" ? "?role=pandit" : ""}`;
}
