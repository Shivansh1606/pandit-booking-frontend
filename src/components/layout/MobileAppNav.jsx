import { House, LayoutGrid, CalendarDays, UserRound, Inbox } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import { isPanditWorkspace } from "@/components/dashboard/dashboardRoutes";

export default function MobileAppNav() {
  const { user } = useAuth();
  const { pathname, search } = useLocation();
  const professional = isPanditWorkspace(user, pathname, search);
  const accountRoute = ["/login", "/signup", "/profile", "/register-as-pandit", "/forgot-password", "/pandit/workspace"].includes(pathname);
  const exploreRoute = pathname === "/searchPandits" || pathname.startsWith("/services") || pathname.startsWith("/book-pandit/") || pathname.startsWith("/plan-puja/") || pathname.startsWith("/saved-plan/") || pathname.startsWith("/booking-confirmation/");
  const items = professional ? [
    { label: "Dashboard", to: "/pandit/dashboard", icon: House, active: pathname === "/pandit/dashboard" },
    { label: "Requests", to: "/bookings?role=pandit", icon: Inbox, active: pathname.startsWith("/bookings") },
    { label: "Calendar", to: "/pandit/workspace", icon: CalendarDays, active: pathname === "/pandit/workspace" },
    { label: "Profile", to: "/profile", icon: UserRound, active: pathname === "/profile" || pathname === "/register-as-pandit" },
  ] : [
    { label: "Home", to: "/", icon: House, active: pathname === "/" },
    { label: "Explore", to: "/searchPandits", icon: LayoutGrid, active: exploreRoute },
    { label: "Bookings", to: "/bookings", icon: CalendarDays, active: pathname.startsWith("/bookings") },
    { label: user ? "Dashboard" : "Account", to: user ? "/customer/dashboard" : "/login", icon: UserRound, active: accountRoute || pathname === "/customer/dashboard" },
  ];
  return (
    <nav className="mobile-app-nav" aria-label="Mobile navigation">
      {items.map(({ label, to, icon: Icon, active }) => (
        <Link key={label} to={to} aria-current={active ? "page" : undefined} className={`mobile-app-nav__item ${active ? "is-active" : ""}`}>
          <span><Icon size={22} strokeWidth={1.7} aria-hidden="true" /></span><span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
