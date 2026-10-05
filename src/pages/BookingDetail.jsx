import { useState } from "react";
import PropTypes from "prop-types";
import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import Seo from "@/components/Seo";
import AppPage, { Feedback, StatePanel } from "@/components/shared/AppPage";
import BookingAccess from "@/components/booking/BookingAccess";
import QuoteComposer from "@/components/booking/QuoteComposer";
import { useBookingCommand, useBookingResource, useServerCountdown } from "@/components/booking/useBookingResource";
import { BOOKING_LABELS, formatBookingTime, formatRupees } from "@/components/booking/transactionUtils";
import "@/styles/booking-workspace.css";

export function RequestDetail({ booking, onChange, onRefresh }) {
  const command = useBookingCommand();
  const [agreed, setAgreed] = useState(false);
  const [reasonAction, setReasonAction] = useState("");
  const seconds = useServerCountdown(booking.expires_at, booking.server_time);
  const open = ["requested", "quoted", "held"].includes(booking.status) && seconds !== 0;
  const status = !open && ["requested", "quoted", "held"].includes(booking.status) ? "expired" : booking.status;
  const quote = booking.quotes[0];
  const isCustomer = booking.viewer_role === "customer";
  const action = (name, payload) => command.run(`/bookings/${booking.id}/${name}/`, payload, (data) => { setReasonAction(""); setAgreed(false); onChange(data); });
  return <div className="booking-detail-stack">
    <section className="flow-card shadow-sm"><div className="booking-card-top"><span className={`booking-status booking-status--${status}`}>{BOOKING_LABELS[status]}</span><button className="flow-back" disabled={command.busy} onClick={onRefresh}>Refresh status</button></div><h2>{booking.service_snapshot.name}</h2><p className="flow-card-description">Request #{booking.id.slice(0, 8)} · {isCustomer ? `With ${booking.pandit_name}` : `For ${booking.customer_name}`}</p>
      {booking.request_source === "direct_enquiry" && <p className="booking-preference-note">Direct availability enquiry · scope and price require Pandit Ji’s review. Sending a quote publishes the required working time; only customer acceptance creates a temporary hold.</p>}
      <dl className="booking-facts"><div><dt>Requested ceremony</dt><dd>{formatBookingTime(booking.starts_at)}</dd></div><div><dt>Venue area</dt><dd>{booking.city} · {booking.pincode}</dd></div><div><dt>Language</dt><dd>{booking.language}</dd></div><div><dt>{status === "held" ? "Hold expires" : "Response / quote deadline"}</dt><dd>{formatBookingTime(booking.expires_at)}</dd></div></dl>
      {booking.preparation_notes && <><h3 className="mt-6">Preparation notes</h3><p className="booking-description">{booking.preparation_notes}</p></>}
    </section>
    {status === "held" ? <section className="booking-hold"><strong>{seconds === null ? "Checking hold…" : `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")} remaining`}</strong><h2>Your slot is temporarily held.</h2><p className="mt-2 text-sm leading-6">This is not a confirmed ceremony. Payments are not enabled in this release. You can cancel, or the hold will expire automatically without a charge.</p></section> : <Feedback title="No payment collected · not a confirmed ceremony">{status === "requested" ? "Your request is in Pandit Ji’s inbox. Check here for a response; SMS and email booking notifications are not enabled yet." : status === "expired" ? "The server window has elapsed. No capacity remains reserved. Start a new request if you still need this service." : "Review the agreed scope and deadline. A quote alone does not reserve availability."}</Feedback>}
    {quote && <section className="flow-card shadow-sm"><div className="booking-card-top"><h2>Your quote</h2><span className="booking-status">Version {quote.version}</span></div><p className="flow-form-hint">{formatBookingTime(quote.starts_at)} – {formatBookingTime(quote.ends_at)}</p><p className="booking-description">{quote.scope}</p>
      <div className="mt-5">{quote.line_items.map((item, index) => <div className="booking-line" key={index}><span>{item.label}</span><strong>{formatRupees(item.amount)}</strong></div>)}<div className="booking-line"><strong>Total · INR</strong><strong>{formatRupees(quote.total)}</strong></div></div>
      <p className="flow-form-hint mt-3">Quote valid until {formatBookingTime(quote.valid_until)}. A {quote.buffer_minutes}-minute buffer on each side is included in the reserved calendar interval.</p>
      <details className="mt-5"><summary className="font-semibold">Read the acceptance terms</summary><p className="booking-description">{quote.terms}</p></details>
      {isCustomer && open && status === "quoted" && <div className="flow-form"><label className="flex items-start gap-3 text-sm leading-6"><input className="mt-1 h-5 w-5 shrink-0" type="checkbox" checked={agreed} disabled={command.busy} onChange={(event) => setAgreed(event.target.checked)} /><span>I have reviewed this quote and its terms. I understand acceptance creates a temporary hold, not a payment or confirmed ceremony.</span></label><button className="flow-button" disabled={!agreed || command.busy} onClick={() => action("accept", { expected_version: booking.version, quote_id: quote.id })}>{command.busy ? "Checking availability…" : "Accept quote & hold slot"}</button></div>}
      {booking.quotes.length > 1 && <details className="mt-6"><summary>Previous quote versions</summary>{booking.quotes.slice(1).map((previous) => <div className="booking-selected mt-3" key={previous.id}><strong>Version {previous.version} · {formatRupees(previous.total)}</strong><p className="booking-description">{previous.scope}</p><p className="flow-form-hint">Superseded. This version cannot be accepted.</p></div>)}</details>}
    </section>}
    {!isCustomer && open && status !== "held" && <QuoteComposer key={booking.version} booking={booking} busy={command.busy} onSubmit={(payload) => action("quote", payload)} />}
    {command.error && <Feedback type="error" title="Action needs attention">{command.error} <button className="underline" disabled={command.busy} onClick={onRefresh}>Refresh request</button></Feedback>}
    {open && (isCustomer || status !== "held") && <section className="flow-card shadow-sm"><h2>{isCustomer ? "Need to change your plans?" : "Unable to take this request?"}</h2><p className="flow-card-description">{isCustomer ? "Cancellation closes this request and releases any temporary hold. No payment has been collected." : "Declining lets the customer know they need another Pandit or schedule."}</p>
      {!reasonAction ? <button className="flow-button flow-button--secondary mt-4" disabled={command.busy} onClick={() => setReasonAction(isCustomer ? "cancel" : "decline")}>{isCustomer ? "Cancel request…" : "Decline request…"}</button> : <form className="flow-form" onSubmit={(event) => { event.preventDefault(); action(reasonAction, { expected_version: booking.version, reason: new FormData(event.currentTarget).get("reason").trim() }); }}><label className="flow-field">Reason (shared with the other participant)<textarea name="reason" required minLength={3} maxLength={300} disabled={command.busy} rows={2} /></label><div className="flow-actions"><button type="submit" className="flow-button" disabled={command.busy}>{command.busy ? "Updating…" : `Confirm ${reasonAction}`}</button><button type="button" className="flow-back" disabled={command.busy} onClick={() => setReasonAction("")}>Keep request</button></div></form>}
    </section>}
    <section className="flow-card shadow-sm"><h2>Your request timeline</h2><ol className="booking-timeline">{booking.events.map((event) => <li key={event.id}><time dateTime={event.created_at}>{formatBookingTime(event.created_at)}</time><p>{event.message}</p></li>)}{status === "expired" && booking.status !== "expired" && <li><p>The deadline has passed. Refresh for the latest server state.</p></li>}</ol></section>
    {!open && <Link className="flow-button" to="/services">Explore services for a new request</Link>}
  </div>;
}
RequestDetail.propTypes = { booking: PropTypes.object.isRequired, onChange: PropTypes.func.isRequired, onRefresh: PropTypes.func.isRequired };

function DetailContent() {
  const { bookingId } = useParams();
  const resource = useBookingResource(`/bookings/${encodeURIComponent(bookingId)}/`);
  if (resource.loading) return <StatePanel loading title="Opening your request…" />;
  if (resource.error) return <StatePanel title="Request unavailable" description={resource.error}><button className="flow-button" onClick={resource.refresh}>Try again</button></StatePanel>;
  return <RequestDetail key={bookingId} booking={resource.data} onChange={resource.setData} onRefresh={resource.refresh} />;
}

export default function BookingDetail() {
  const [params] = useSearchParams();
  const location = useLocation();
  const professional = params.get("role") === "pandit";
  return <><Seo title="Booking Request & Quote | Hawan Karao" description="Review your private puja request, quote history and temporary reservation status." noIndex /><AppPage eyebrow="A CLEAR NEXT STEP" title="Your request, in detail." backTo={professional ? "/bookings?role=pandit" : "/bookings"} backLabel={professional ? "Request inbox" : "My Bookings"}>{location.state?.requestCreated && <Feedback title="Request sent and account-synced">This request is now visible in your My Bookings and in the assigned Pandit Ji’s request inbox. It is not a confirmed ceremony and no payment was collected.</Feedback>}<BookingAccess><DetailContent /></BookingAccess></AppPage></>;
}
