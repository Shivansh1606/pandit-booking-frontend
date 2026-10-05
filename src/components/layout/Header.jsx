//frontend/src/components/layout/Header.jsx
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogIn, LogOut, Menu, UserRoundCheck, UserRoundPlus, X } from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/useAuth";
import MobileAppBar from "./MobileAppBar";
import { dashboardPath, isPanditWorkspace } from "@/components/dashboard/dashboardRoutes";

const navigationItems = [
  { label: "Home", to: "/", end: true },
  { label: "About", to: "/about" },
  { label: "Our Services", to: "/searchPandits?city=&puja=" },
  { label: "My Bookings", to: "/bookings" },
];

const accountItems = [
  { label: "Login", description: "Access your account", to: "/login", icon: LogIn },
  { label: "Sign Up", description: "Create a customer account", to: "/signup", icon: UserRoundPlus },
  { label: "Register as Pandit", description: "Create a professional profile", to: "/register-as-pandit", icon: UserRoundCheck },
];

function desktopLinkClass({ isActive }) {
  return [
    "relative py-2 text-sm font-semibold transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:rounded-full after:bg-orange-600 after:transition-all after:duration-300",
    isActive
      ? "text-orange-700 after:w-full"
      : "text-slate-700 after:w-0 hover:text-orange-700 hover:after:w-full",
  ].join(" ");
}

function mobileLinkClass({ isActive }) {
  return [
    "relative block rounded-lg px-3 py-3 text-sm font-semibold transition-colors after:absolute after:bottom-1.5 after:left-3 after:h-0.5 after:rounded-full after:bg-orange-600 after:transition-all",
    isActive
      ? "bg-orange-50 text-orange-700 after:w-8"
      : "text-slate-700 after:w-0 hover:bg-orange-50 hover:text-orange-700 hover:after:w-8",
  ].join(" ");
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const accountMenuRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthLoading, logout } = useAuth();
  const professional = isPanditWorkspace(user, location.pathname, location.search);
  const visibleNavigation = professional ? [
    { label: "Dashboard", to: "/pandit/dashboard" },
    { label: "Requests", to: "/bookings?role=pandit" },
    { label: "Calendar", to: "/pandit/workspace" },
    { label: "Customer space", to: "/customer/dashboard" },
  ] : navigationItems;
  const isAccountRoute = location.pathname === "/profile" || accountItems.some(({ to }) => location.pathname === to);

  const handleLogout = async () => {
    await logout();
    setIsAccountOpen(false);
    navigate("/", { replace: true });
  };

  useEffect(() => {
    setIsMenuOpen(false);
    setIsAccountOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(event.target)) {
        setIsAccountOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsAccountOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
    <MobileAppBar />
    <header className="hidden md:block sticky top-0 z-40 border-b border-orange-100 bg-white/95 shadow-sm backdrop-blur">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-orange-600 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>

      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="flex shrink-0 items-center" aria-label="Hawan Karao home">
            <img
              src="/images/hawanKarao-logo.jpg"
              alt="Hawan Karao"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {visibleNavigation.map(({ label, to, end }) => (
              <NavLink key={label} to={to} end={end} className={desktopLinkClass}>
                {label}
              </NavLink>
            ))}

            <div ref={accountMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setIsAccountOpen((open) => !open)}
                className={`relative flex items-center gap-1 py-2 text-sm font-semibold transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:rounded-full after:bg-orange-600 after:transition-all after:duration-300 ${
                  isAccountRoute || isAccountOpen
                    ? "text-orange-700 after:w-full"
                    : "text-slate-700 after:w-0 hover:text-orange-700 hover:after:w-full"
                }`}
                aria-expanded={isAccountOpen}
                aria-controls="account-dropdown"
              >
                {isAuthLoading ? "Account" : user?.full_name?.split(" ")[0] || "Account"}
                <ChevronDown className={`h-4 w-4 transition-transform ${isAccountOpen ? "rotate-180" : ""}`} />
              </button>

              {isAccountOpen && (
                <div id="account-dropdown" className="absolute right-0 top-full mt-3 w-72 rounded-2xl border border-orange-100 bg-white p-2 shadow-sm" role="menu">
                  {user ? (
                    <>
                      <div className="border-b border-orange-100 px-3 py-3">
                        <p className="text-sm font-semibold text-slate-900">{user.full_name}</p>
                        <p className="mt-1 truncate text-xs text-slate-500">{user.phone}{user.email ? ` · ${user.email}` : ""}</p>
                      </div>
                      <NavLink to={dashboardPath(user)} role="menuitem" className="mt-2 block rounded-xl px-3 py-3 text-sm font-semibold text-orange-800 hover:bg-orange-50">{user.has_pandit_profile ? "Pandit Dashboard" : "My Dashboard"}</NavLink>
                      {user.has_pandit_profile && <NavLink to="/customer/dashboard" role="menuitem" className="block rounded-xl px-3 py-3 text-sm text-slate-700 hover:bg-orange-50">Customer space · book for family</NavLink>}
                      <NavLink to="/profile" role="menuitem" className={({ isActive }) => `mt-2 flex items-start gap-3 rounded-xl px-3 py-3 transition-colors ${isActive ? "bg-orange-50 text-orange-800" : "text-slate-700 hover:bg-orange-50 hover:text-orange-800"}`}>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600"><UserRoundCheck className="h-4 w-4" /></span>
                        <span><span className="block text-sm font-semibold">My Profile</span><span className="mt-0.5 block text-xs text-slate-500">Account and verification status</span></span>
                      </NavLink>
                      <NavLink to="/register-as-pandit" role="menuitem" className={({ isActive }) => `mt-2 flex items-start gap-3 rounded-xl px-3 py-3 transition-colors ${isActive ? "bg-orange-50 text-orange-800" : "text-slate-700 hover:bg-orange-50 hover:text-orange-800"}`}>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600"><UserRoundCheck className="h-4 w-4" /></span>
                        <span><span className="block text-sm font-semibold">Register as Pandit</span><span className="mt-0.5 block text-xs text-slate-500">Create a professional profile</span></span>
                      </NavLink>
                      <button type="button" onClick={handleLogout} role="menuitem" className="flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left text-slate-700 transition-colors hover:bg-orange-50 hover:text-orange-800">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600"><LogOut className="h-4 w-4" /></span>
                        <span><span className="block text-sm font-semibold">Logout</span><span className="mt-0.5 block text-xs text-slate-500">End your secure session</span></span>
                      </button>
                    </>
                  ) : accountItems.map(({ label, description, to, icon: Icon }) => (
                      <NavLink key={label} to={to} role="menuitem" className={({ isActive }) => `flex items-start gap-3 rounded-xl px-3 py-3 transition-colors ${isActive ? "bg-orange-50 text-orange-800" : "text-slate-700 hover:bg-orange-50 hover:text-orange-800"}`}>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600"><Icon className="h-4 w-4" /></span>
                        <span><span className="block text-sm font-semibold">{label}</span><span className="mt-0.5 block text-xs text-slate-500">{description}</span></span>
                      </NavLink>
                    ))}
                </div>
              )}
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="text-slate-700 hover:bg-orange-50 hover:text-orange-700 md:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {isMenuOpen && (
          <div id="mobile-navigation" className="border-t border-orange-100 py-3 md:hidden">
            <div className="space-y-1 pb-2">
              {visibleNavigation.map(({ label, to, end }) => (
                <NavLink key={label} to={to} end={end} className={mobileLinkClass}>
                  {label}
                </NavLink>
              ))}
              <p className="px-3 pb-1 pt-4 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Account</p>
              {user ? (
                <>
                  <p className="px-3 py-2 text-sm text-slate-600">Signed in as <span className="font-semibold text-slate-900">{user.full_name}</span></p>
                  <NavLink to="/profile" className={mobileLinkClass}><span className="flex items-center gap-2"><UserRoundCheck className="h-4 w-4" />My Profile</span></NavLink>
                  <NavLink to="/register-as-pandit" className={mobileLinkClass}><span className="flex items-center gap-2"><UserRoundCheck className="h-4 w-4" />Register as Pandit</span></NavLink>
                  <button type="button" onClick={handleLogout} className="flex w-full items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-orange-50 hover:text-orange-700"><LogOut className="h-4 w-4" />Logout</button>
                </>
              ) : accountItems.map(({ label, to, icon: Icon }) => (
                  <NavLink key={label} to={to} className={mobileLinkClass}>
                    <span className="flex items-center gap-2"><Icon className="h-4 w-4" />{label}</span>
                  </NavLink>
                ))}
            </div>
          </div>
        )}
      </nav>
    </header>
    </>
  );
}
