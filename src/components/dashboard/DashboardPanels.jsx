import PropTypes from "prop-types";
import { ArrowUpRight, CalendarDays, Check, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";
import { BOOKING_LABELS, formatBookingTime } from "@/components/booking/transactionUtils";
import { bookingDetailPath } from "./dashboardRoutes";

export function DashboardStats({ items }) {
  return <dl className="dash-stats">{items.map(({ label, value, hint, icon: Icon }) => <div className="dash-stat shadow-sm" key={label}><div><dt>{label}</dt><dd>{value}</dd><p>{hint}</p></div><span className="dash-stat__icon"><Icon size={21} aria-hidden="true" /></span></div>)}</dl>;
}
DashboardStats.propTypes = { items: PropTypes.array.isRequired };

export function DashboardAction({ title, description, to, icon: Icon }) {
  return <Link className="dash-action shadow-sm" to={to}><span className="dash-action__icon"><Icon size={23} aria-hidden="true" /></span><span><strong>{title}</strong><small>{description}</small></span><ArrowUpRight size={19} aria-hidden="true" /></Link>;
}
DashboardAction.propTypes = { title: PropTypes.string.isRequired, description: PropTypes.string.isRequired, to: PropTypes.string.isRequired, icon: PropTypes.elementType.isRequired };

export function BookingPreview({ title, description, bookings, mode, emptyTitle, emptyText }) {
  return <section className="dash-panel shadow-sm"><div className="dash-panel__heading"><div><h2>{title}</h2><p>{description}</p></div><Link to={mode === "pandit" ? "/bookings?role=pandit" : "/bookings"}>View all<ArrowUpRight size={15} aria-hidden="true" /></Link></div>
    {bookings.length ? <ul className="dash-bookings">{bookings.map((booking) => <li key={booking.id}><Link to={bookingDetailPath(booking.id, mode)}><span className="dash-bookings__icon"><CalendarDays size={20} aria-hidden="true" /></span><span className="dash-bookings__body"><strong>{booking.service_snapshot.name}</strong><small>{mode === "pandit" ? `For ${booking.customer_name}` : `With ${booking.pandit_name}`} · {formatBookingTime(booking.starts_at)}</small><span className={`booking-status booking-status--${booking.status}`}>{BOOKING_LABELS[booking.status] || booking.status}</span></span><ArrowUpRight size={17} aria-hidden="true" /></Link></li>)}</ul> : <div className="dash-empty"><CalendarDays size={27} aria-hidden="true" /><h3>{emptyTitle}</h3><p>{emptyText}</p></div>}
  </section>;
}
BookingPreview.propTypes = { title: PropTypes.string.isRequired, description: PropTypes.string.isRequired, bookings: PropTypes.array.isRequired, mode: PropTypes.oneOf(["customer", "pandit"]).isRequired, emptyTitle: PropTypes.string.isRequired, emptyText: PropTypes.string.isRequired };

export function ListingReadiness({ profile, setup }) {
  const steps = [
    { label: "Identity document", done: profile.identity_verified, description: profile.identity_verified ? "Identity evidence approved." : "Upload identity evidence and follow its review.", to: "/profile?section=documents", action: "Manage documents" },
    { label: "Professional profile", done: profile.profile_status === "verified", description: profile.profile_status === "verified" ? "Professional application approved." : profile.profile_status === "rejected" ? "Read your review note and submit the requested changes." : "Waiting for the team's professional-profile approval.", to: "/register-as-pandit", action: "Review application" },
    { label: "Activated service offering", done: setup.active_offerings > 0, description: setup.active_offerings ? `${setup.active_offerings} published service ${setup.active_offerings === 1 ? "offering" : "offerings"}.` : "The team must review your service scope and supported areas.", to: "/pandit/workspace", action: "View offerings" },
    { label: "Dated working windows", done: setup.working_windows > 0, description: setup.working_windows ? `${setup.working_windows} future working ${setup.working_windows === 1 ? "window" : "windows"}.` : "Add dated hours, including preparation and travel buffers.", to: "/pandit/workspace", action: "Manage calendar" },
  ];
  return <section className="dash-panel shadow-sm"><div className="dash-panel__heading"><div><h2>Your listing & readiness</h2><p>Profile visibility and booking availability are separate.</p></div><span className={`dash-pill ${profile.is_public ? "dash-pill--success" : ""}`}>{profile.is_public ? "Public profile" : "Not public yet"}</span></div>
    {!profile.is_public && <div className="dash-visibility" role="status"><strong>Why families cannot find you yet</strong><ul>{profile.reasons.map((reason) => <li key={reason.code}>{reason.message}</li>)}</ul></div>}
    {profile.review_note && <blockquote className="dash-review-note"><strong>Team review note</strong><p>{profile.review_note}</p></blockquote>}
    <ol className="dash-readiness">{steps.map((step) => <li key={step.label}><span className={step.done ? "is-done" : ""}>{step.done ? <Check size={17} aria-label="Complete" /> : <Clock3 size={17} aria-label="Pending" />}</span><div><h3>{step.label}</h3><p>{step.description}</p><Link to={step.to}>{step.action}<ArrowUpRight size={13} aria-hidden="true" /></Link></div></li>)}</ol>
    {profile.is_public && <Link className="flow-button flow-button--secondary" to={`/book-pandit/${profile.id}`}>View your public profile<ArrowUpRight size={16} /></Link>}
    <p className="flow-form-hint mt-4">Working windows do not guarantee a free slot. Each request and quote acceptance is checked against blocks and other reservations.</p>
  </section>;
}
ListingReadiness.propTypes = { profile: PropTypes.object.isRequired, setup: PropTypes.object.isRequired };
