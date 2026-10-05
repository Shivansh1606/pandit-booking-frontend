import PropTypes from "prop-types";
import { Link, Navigate } from "react-router-dom";
import Seo from "@/components/Seo";
import AppPage, { StatePanel } from "@/components/shared/AppPage";
import BookingAccess from "@/components/booking/BookingAccess";
import { useBookingResource } from "@/components/booking/useBookingResource";
import { CustomerDashboardView, PanditDashboardView } from "@/components/dashboard/DashboardViews";
import { dashboardPath } from "@/components/dashboard/dashboardRoutes";
import { useAuth } from "@/context/useAuth";

function DashboardContent({ mode }) {
  const { user } = useAuth();
  const resource = useBookingResource(`/dashboards/${mode}/`);
  if (resource.loading) return <StatePanel loading title={mode === "pandit" ? "Opening your Pandit workspace…" : "Getting your personal space ready…"} />;
  if (resource.error) return <StatePanel title="Your dashboard could not be loaded" description={resource.error}><button className="flow-button" onClick={resource.refresh}>Try again</button></StatePanel>;
  const View = mode === "pandit" ? PanditDashboardView : CustomerDashboardView;
  return <View data={resource.data} user={user} onRefresh={resource.refresh} />;
}
DashboardContent.propTypes = { mode: PropTypes.oneOf(["customer", "pandit"]).isRequired };

export default function Dashboard({ mode }) {
  const { user } = useAuth();
  return <><Seo title={`${mode === "pandit" ? "Pandit Workspace" : "My Dashboard"} | Hawan Karao`} description="Your private workspace for account details, puja requests and next steps." noIndex /><AppPage className="dashboard-page"><BookingAccess>{mode === "pandit" && !user?.has_pandit_profile ? <StatePanel title="Build your professional space." description="Create a Pandit application to access your professional dashboard. Your customer account stays available."><Link className="flow-button" to="/register-as-pandit">Register as Pandit Ji</Link><Link className="flow-back mt-4" to="/customer/dashboard">Back to my customer space</Link></StatePanel> : <DashboardContent key={mode} mode={mode} />}</BookingAccess></AppPage></>;
}
Dashboard.propTypes = { mode: PropTypes.oneOf(["customer", "pandit"]).isRequired };

export function DashboardRedirect() {
  const { user, isAuthLoading } = useAuth();
  if (isAuthLoading) return <AppPage><StatePanel loading title="Opening your dashboard…" /></AppPage>;
  return <Navigate to={user ? dashboardPath(user) : "/login"} replace />;
}
