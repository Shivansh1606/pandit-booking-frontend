import PropTypes from "prop-types";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import { StatePanel } from "@/components/shared/AppPage";

export default function BookingAccess({ children }) {
  const { user, isAuthLoading } = useAuth();
  const location = useLocation();
  if (isAuthLoading) return <StatePanel loading title="Opening your account…" />;
  if (!user) return <StatePanel title="Your plans deserve a secure place." description="Sign in to send requests, review quotes and access your bookings across devices.">
    <Link className="flow-button" to="/login" state={{ from: location.pathname + location.search }}>Login to continue</Link>
    <Link className="flow-back mt-4" to="/signup">New here? Create an account</Link>
  </StatePanel>;
  return <div key={user.id}>{children}</div>;
}
BookingAccess.propTypes = { children: PropTypes.node.isRequired };
