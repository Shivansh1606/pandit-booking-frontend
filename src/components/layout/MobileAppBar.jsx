import { UserRound } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import { isPanditWorkspace } from "@/components/dashboard/dashboardRoutes";

export default function MobileAppBar() {
  const { user } = useAuth();
  const { pathname, search } = useLocation();
  const professional = isPanditWorkspace(user, pathname, search);
  return (
    <header className="home-app-bar">
      <a className="sr-only focus:not-sr-only" href="#main-content">Skip to main content</a>
      <Link to={professional ? "/pandit/dashboard" : "/"} aria-label="Hawan Karao home"><img src="/images/hawanKarao-rb2.png" alt="Hawan Karao" width="1204" height="212" /></Link>
      <span className="home-app-bar__tagline">{professional ? "Pandit workspace" : "Tradition. Together."}</span>
      <Link className="home-app-bar__account" to={user ? (professional ? "/pandit/dashboard" : "/customer/dashboard") : "/login"} aria-label={user ? "Open my dashboard" : "Login to your account"}>{user?.full_name ? <span>{user.full_name.trim().charAt(0).toUpperCase()}</span> : <UserRound size={20} strokeWidth={1.7} />}</Link>
    </header>
  );
}
