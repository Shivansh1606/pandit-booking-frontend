import PropTypes from "prop-types";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CalendarDays, Send } from "lucide-react";
import { Feedback, StatePanel } from "@/components/shared/AppPage";
import BookingAccess from "./BookingAccess";
import { useBookingCommand, useBookingResource } from "./useBookingResource";
import { formatBookingTime, indiaInputToISO } from "./transactionUtils";

export function BookingReadinessState({ reason }) {
  const noCalendar = reason === "calendar";
  return <StatePanel title={noCalendar ? "Requests are paused until working hours are published." : "Booking requests are not open for this profile yet."} description={noCalendar ? "An approved service exists, but Pandit Ji has no dated working window in the next 90 days. No booking request has been created." : "This profile has no reviewed, activated service offering. No request has been created and Pandit Ji has not been notified."}>{noCalendar && <Link className="flow-button" to="/services">Explore another service</Link>}</StatePanel>;
}
BookingReadinessState.propTypes = { reason: PropTypes.oneOf(["offering", "calendar"]).isRequired };

export function DirectRequestFields({ pandit, draft = null }) {
  const navigate = useNavigate();
  const command = useBookingCommand();
  const services = Array.isArray(pandit.pooja_types) ? pandit.pooja_types.filter(Boolean) : [];
  const languages = Array.isArray(pandit.languages) ? pandit.languages.filter(Boolean) : [];
  if (!services.length || !languages.length) return <BookingReadinessState reason="offering" />;
  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      command.run("/bookings/", {
        pandit_id: pandit.id,
        service_name: form.get("service_name"),
        city: form.get("city").trim(),
        pincode: form.get("pincode"),
        language: form.get("language"),
        starts_at: indiaInputToISO(form.get("starts_at")),
        preparation_notes: form.get("preparation_notes").trim(),
      }, (saved) => navigate(`/bookings/${saved.id}`, { state: { requestCreated: true } }));
    } catch (error) { command.setError(error.message); }
  }
  return <section className="flow-card shadow-sm"><span className="flow-icon mb-4"><Send size={24} aria-hidden="true" /></span><p className="flow-eyebrow">DIRECT AVAILABILITY ENQUIRY</p><h2>Ask Pandit Ji about your preferred time.</h2><p className="flow-card-description">This creates an account-synced request even though a reviewed service package has not been activated yet. Pandit Ji must still review the scope and publish working time before quoting.</p>
    <form className="flow-form" onSubmit={submit}><fieldset disabled={command.busy} className="space-y-5">
      <label className="flow-field">Puja or ceremony<select name="service_name" required defaultValue={services.includes(draft?.service_name) ? draft.service_name : ""}><option value="">Choose a listed specialisation</option>{services.map((service) => <option key={service}>{service}</option>)}</select></label>
      <div className="flow-field-grid"><label className="flow-field">Venue city<input name="city" maxLength={120} required autoComplete="address-level2" /></label><label className="flow-field">Venue pincode<input name="pincode" inputMode="numeric" pattern="[1-9][0-9]{5}" maxLength={6} required autoComplete="postal-code" /></label></div>
      <div className="flow-field-grid"><label className="flow-field">Preferred language<select name="language" required defaultValue=""><option value="">Choose a language</option>{languages.map((language) => <option key={language}>{language}</option>)}</select></label><label className="flow-field">Preferred date & time (IST)<input name="starts_at" type="datetime-local" defaultValue={/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(draft?.starts_at || "") ? draft.starts_at : ""} required /></label></div>
      <label className="flow-field">Requirements or questions (optional)<textarea name="preparation_notes" maxLength={1000} rows={3} placeholder="Venue access, samagri questions or ceremony requirements" /><span className="flow-form-hint">Do not include Aadhaar, passwords, medical records or a full home address.</span></label>
    </fieldset><Feedback title="An enquiry—not a confirmed ceremony">Pandit Ji will see this in the request inbox. No price, slot or service scope is agreed until a quote is issued and accepted.</Feedback>{command.error && <Feedback type="error" title="Request needs attention">{command.error}</Feedback>}<button className="flow-button flow-button--full" disabled={command.busy} type="submit">{command.busy ? "Sending enquiry…" : "Send availability enquiry"}<Send size={17} aria-hidden="true" /></button></form>
  </section>;
}
DirectRequestFields.propTypes = { pandit: PropTypes.object.isRequired, draft: PropTypes.object };

function RequestFields({ offerings, panditId }) {
  const navigate = useNavigate();
  const availabilityResource = useBookingResource(`/availability/${panditId}/`, false);
  const command = useBookingCommand();
  const [offeringId, setOfferingId] = useState(offerings[0]?.id || "");
  const offering = offerings.find((item) => item.id === offeringId);
  if (availabilityResource.loading) return <StatePanel loading title="Checking Pandit Ji’s working calendar…" />;
  if (availabilityResource.error) return <StatePanel title="Booking calendar unavailable" description={availabilityResource.error}><button className="flow-button" onClick={availabilityResource.refresh}>Try again</button></StatePanel>;
  const availability = availabilityResource.data;
  const workingWindows = Array.isArray(availability?.windows) ? availability.windows.filter((item) => !item.is_blocked) : [];
  if (!workingWindows.length) return <BookingReadinessState reason="calendar" />;
  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      const payload = { offering_id: offeringId, starts_at: indiaInputToISO(form.get("starts_at")), pincode: form.get("pincode"), language: form.get("language"), preparation_notes: form.get("preparation_notes").trim() };
      command.run("/bookings/", payload, (saved) => navigate(`/bookings/${saved.id}`, { state: { requestCreated: true } }));
    } catch (error) { command.setError(error.message); }
  }
  return <section className="flow-card shadow-sm">
    <span className="flow-icon mb-4"><CalendarDays size={24} aria-hidden="true" /></span>
    <h2>Make a thoughtful request.</h2><p className="flow-card-description">Choose an approved service and tell Pandit Ji what you need. Review a personalised quote before accepting anything.</p>
    <form className="flow-form" onSubmit={submit}>
      <fieldset disabled={command.busy} className="space-y-5">
        <label className="flow-field">Service<select value={offeringId} onChange={(event) => setOfferingId(event.target.value)} required>{offerings.map((item) => <option key={item.id} value={item.id}>{item.service.name}</option>)}</select></label>
        {offering && <div className="booking-selected"><strong>{offering.service.name}</strong><p>{offering.service.summary}</p><Link className="flow-back mt-2" to={`/services/${offering.service.slug}`}>Read inclusions & preparation</Link></div>}
        <div className="flow-field-grid" key={offeringId}>
          <label className="flow-field">Venue pincode<select name="pincode" required><option value="">Choose your area</option>{offering?.pincodes.map((code) => <option key={code}>{code}</option>)}</select></label>
          <label className="flow-field">Preferred language<select name="language" required><option value="">Choose a language</option>{offering?.languages.map((language) => <option key={language}>{language}</option>)}</select></label>
        </div>
        <label className="flow-field">Preferred date & time (IST)<input name="starts_at" type="datetime-local" required /><span className="flow-form-hint">Requests need advance notice. The server checks working hours, travel buffers and existing holds.</span></label>
        <details className="booking-selected"><summary>View published working windows</summary><ul className="mt-3 space-y-2 text-sm">{workingWindows.slice(0, 8).map((item) => <li key={item.id}>{formatBookingTime(item.starts_at)} – {formatBookingTime(item.ends_at)}</li>)}</ul><p className="flow-form-hint mt-3">Windows are indicative, not guaranteed availability. Blocks and other holds are checked when you submit and accept.</p></details>
        <label className="flow-field">Preparation or accessibility needs (optional)<textarea name="preparation_notes" maxLength={1000} rows={3} placeholder="Language preferences, venue access or samagri questions" /><span className="flow-form-hint">Shared with your selected Pandit. Do not include Aadhaar, passwords, medical records or a full home address.</span></label>
      </fieldset>
      <Feedback title="Request first. Decide after your quote.">No payment is collected and no time slot is reserved when you send this request.</Feedback>
      {command.error && <Feedback type="error" title="Request needs attention">{command.error}</Feedback>}
      <button className="flow-button flow-button--full" disabled={command.busy} type="submit">{command.busy ? "Sending request…" : "Send booking request"}<Send size={17} aria-hidden="true" /></button>
      <Link className="flow-back" to="/bookings">Already sent a request? Open My Bookings</Link>
    </form>
  </section>;
}
RequestFields.propTypes = { offerings: PropTypes.array.isRequired, panditId: PropTypes.string.isRequired };

export default function BookingRequestForm({ panditId, pandit, directDraft = null }) {
  const [page, setPage] = useState(1);
  const resource = useBookingResource(`/offerings/?pandit=${encodeURIComponent(panditId)}&page=${page}`, false);
  if (resource.loading) return <StatePanel loading title="Checking available services…" />;
  if (resource.error) return <StatePanel title="Services could not be loaded" description={resource.error}><button className="flow-button" onClick={resource.refresh}>Try again</button></StatePanel>;
  if (!resource.data.results.length) return <BookingAccess><DirectRequestFields pandit={pandit} draft={directDraft} /></BookingAccess>;
  return <><BookingAccess><RequestFields key={page} offerings={resource.data.results} panditId={panditId} /></BookingAccess>
    {(resource.data.previous || resource.data.next) && <div className="flow-actions"><button className="flow-button flow-button--secondary" disabled={!resource.data.previous} onClick={() => setPage(page - 1)}>Previous services</button><button className="flow-button flow-button--secondary" disabled={!resource.data.next} onClick={() => setPage(page + 1)}>More services</button></div>}
  </>;
}
BookingRequestForm.propTypes = { panditId: PropTypes.string.isRequired, pandit: PropTypes.object.isRequired, directDraft: PropTypes.object };
