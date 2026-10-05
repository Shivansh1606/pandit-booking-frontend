import PropTypes from "prop-types";
import { useState } from "react";

export default function QuoteComposer({ booking, busy, onSubmit }) {
  const [items, setItems] = useState([{ label: "Pandit service", amount: "" }]);
  const isDirectEnquiry = booking.request_source === "direct_enquiry";
  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onSubmit({ expected_version: booking.version, duration_minutes: Number(form.get("duration_minutes")), valid_hours: Number(form.get("valid_hours")), scope: form.get("scope").trim(), line_items: items.map((item) => ({ label: item.label.trim(), amount: item.amount })) });
  }
  return <section className="flow-card shadow-sm"><h2>{booking.quotes.length ? "Issue a revised quote" : "Prepare a clear quote"}</h2><p className="flow-card-description">Include all agreed charges and explain who supplies samagri. A new version replaces the previous offer, without changing its history.</p>
    {isDirectEnquiry && <p className="booking-preference-note">Sending this quote publishes a working window for the ceremony duration and its preparation/travel buffer. It declares that you can serve this time, but does not reserve the slot.</p>}
    <form className="flow-form" onSubmit={submit}><fieldset disabled={busy} className="space-y-5">
      <div className="flow-field-grid"><label className="flow-field">Ceremony duration (minutes)<input name="duration_minutes" type="number" min={30} max={720} defaultValue={booking.service_snapshot.duration_minutes || 60} required /></label><label className="flow-field">Quote valid for (hours)<input name="valid_hours" type="number" min={1} max={168} defaultValue={24} required /></label></div>
      {items.map((item, index) => <div className="flow-field-grid" key={index}><label className="flow-field">Charge {index + 1}<input value={item.label} maxLength={120} required onChange={(event) => setItems(items.map((line, i) => i === index ? { ...line, label: event.target.value } : line))} /></label><label className="flow-field">Amount (INR)<input type="number" min="0" max="999999.99" step="0.01" required value={item.amount} onChange={(event) => setItems(items.map((line, i) => i === index ? { ...line, amount: event.target.value } : line))} /></label></div>)}
      <div className="flow-actions"><button className="flow-button flow-button--secondary" type="button" disabled={items.length >= 20} onClick={() => setItems([...items, { label: "", amount: "" }])}>Add charge</button>{items.length > 1 && <button className="flow-back" type="button" onClick={() => setItems(items.slice(0, -1))}>Remove last charge</button>}</div>
      <label className="flow-field">Agreed scope & responsibilities<textarea name="scope" minLength={20} maxLength={2000} rows={5} required placeholder="Describe the ritual, samagri responsibility, venue assumptions and anything excluded." /></label>
      <p className="flow-form-hint">The server calculates the final total and checks the buffer, blocked time and existing holds. No booking is confirmed by issuing a quote.</p>
    </fieldset><button className="flow-button" disabled={busy} type="submit">{busy ? "Sending…" : isDirectEnquiry ? "Publish availability & send quote" : "Send quote for review"}</button></form>
  </section>;
}
QuoteComposer.propTypes = { booking: PropTypes.object.isRequired, busy: PropTypes.bool.isRequired, onSubmit: PropTypes.func.isRequired };
