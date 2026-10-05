import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CalendarDays, RefreshCw } from "lucide-react";
import Seo from "@/components/Seo";
import AppPage, { StatePanel } from "@/components/shared/AppPage";
import BookingAccess from "@/components/booking/BookingAccess";
import { useBookingResource } from "@/components/booking/useBookingResource";
import { BOOKING_LABELS, formatBookingTime } from "@/components/booking/transactionUtils";
import "@/styles/booking-workspace.css";
import { useAuth } from "@/context/useAuth";
import { bookingDetailPath } from "@/components/dashboard/dashboardRoutes";

function BookingListContent() {
  const { user } = useAuth();
  const [params] = useSearchParams();
  const role = user.has_pandit_profile && params.get("role") === "pandit" ? "pandit" : "customer";
  const [page, setPage] = useState(1);
  const resource = useBookingResource(`/bookings/?role=${role}&page=${page}`);
  return <>
    <div className="booking-workspace-heading"><nav className="booking-tabs" aria-label="Booking view"><Link to="/bookings" onClick={() => setPage(1)} aria-current={role === "customer" ? "page" : undefined}>My requests</Link>{user.has_pandit_profile && <><Link to="/bookings?role=pandit" onClick={() => setPage(1)} aria-current={role === "pandit" ? "page" : undefined}>Pandit inbox</Link><Link to="/pandit/workspace">My service calendar</Link></>}</nav><button className="flow-button flow-button--secondary" onClick={resource.refresh} disabled={resource.loading}><RefreshCw size={16} />Refresh</button></div>
    {resource.loading ? <StatePanel loading title="Getting your requests…" /> : resource.error ? <StatePanel title="Your requests could not be loaded" description={resource.error}><button className="flow-button" onClick={resource.refresh}>Try again</button></StatePanel> : !resource.data.results.length ? <StatePanel title={role === "pandit" ? "Your next request will appear here." : "A meaningful occasion starts with a request."} description={role === "pandit" ? "Activate your reviewed offerings through the team, then publish your dated working windows." : "Browse approved services and send a request. Your quotes and booking progress will stay together here."}><Link className="flow-button" to={role === "pandit" ? "/pandit/workspace" : "/services"}>{role === "pandit" ? "Open service calendar" : "Explore services"}</Link></StatePanel> : <>
      <div className="booking-grid">{resource.data.results.map((booking) => <article key={booking.id} className="flow-card shadow-sm"><div className="booking-card-top"><span className={`booking-status booking-status--${booking.status}`}>{BOOKING_LABELS[booking.status] || booking.status}</span><span className="text-xs text-stone-500">#{booking.id.slice(0, 8)}</span></div><h2>{booking.service_snapshot.name}</h2><p className="flow-card-description">{role === "pandit" ? `For ${booking.customer_name}` : `With ${booking.pandit_name}`}</p><p className="booking-meta"><CalendarDays size={16} aria-hidden="true" />{formatBookingTime(booking.starts_at)}</p><p className="flow-form-hint mt-3">{booking.city} · {booking.pincode} · {booking.language}</p><Link className="flow-button flow-button--secondary mt-5" to={bookingDetailPath(booking.id, role)}>View request & quote</Link></article>)}</div>
      <div className="flow-actions"><button className="flow-button flow-button--secondary" disabled={!resource.data.previous} onClick={() => setPage(page - 1)}>Previous</button><span>Page {page}</span><button className="flow-button flow-button--secondary" disabled={!resource.data.next} onClick={() => setPage(page + 1)}>Next</button></div>
    </>}
    <p className="flow-form-hint mt-6">These are account-synced requests. Older personal plans saved on this device are separate and were never submitted automatically. Notifications and payments are not enabled yet; refresh your inbox for updates.</p>
  </>;
}

export default function MyBookings() {
  const { user } = useAuth();
  const [params] = useSearchParams();
  const professional = Boolean(user?.has_pandit_profile && params.get("role") === "pandit");
  return <><Seo title={`${professional ? "Pandit Request Inbox" : "My Bookings"} | Hawan Karao`} description="Manage your puja requests, personalised quotes and temporary holds." noIndex /><AppPage backTo={professional ? "/pandit/dashboard" : "/customer/dashboard"} backLabel="My dashboard" eyebrow={professional ? "PANDIT WORKSPACE" : "EVERY DETAIL, IN ONE PLACE"} title={professional ? "Your request inbox." : "Your puja journey."} description={professional ? "Respond to families, share clear quotes and follow each request." : "Requests, quotes and next steps—securely connected to your account."}><BookingAccess><BookingListContent key={professional ? "pandit" : "customer"} /></BookingAccess></AppPage></>;
}
