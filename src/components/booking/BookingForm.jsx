/* eslint-disable react/prop-types */
import { useState } from "react";
import { ArrowRight, Bookmark } from "lucide-react";
import { Feedback } from "@/components/shared/AppPage";
import { formatPlanDate, formatPlanTime, todayInIndia, validatePlan } from "./bookingUtils";

export default function BookingForm({ pandit, onSave, busy, error }) {
  const [plan, setPlan] = useState({ pooja_type: "", date: "", time: "" });
  const [validationError, setValidationError] = useState("");
  const services = Array.isArray(pandit.pooja_types) ? [...new Set(pandit.pooja_types)] : [];
  const update = (key, value) => { setPlan((current) => ({ ...current, [key]: value })); setValidationError(""); };
  const submit = (event) => {
    event.preventDefault();
    if (busy) return;
    const message = validatePlan(plan, services);
    if (message) { setValidationError(message); return; }
    onSave(plan);
  };
  return (
    <section className="flow-card">
      <span className="flow-icon mb-4"><Bookmark size={23} aria-hidden="true" /></span>
      <h2>A little planning. A meaningful puja.</h2>
      <p className="flow-card-description">Choose your ritual and preferred schedule. Keep a personal plan to discuss with Pandit Ji.</p>
      <form className="flow-form booking-form" onSubmit={submit}>
        <fieldset disabled={busy}><legend><span>01</span>Your service</legend><label className="flow-field" htmlFor="plan-service">Puja or ceremony<select id="plan-service" required value={plan.pooja_type} onChange={(event) => update("pooja_type", event.target.value)}><option value="">Choose a puja</option>{services.map((service) => <option key={service} value={service}>{service}</option>)}</select></label>{!services.length && <p className="booking-preference-note">This profile has not listed any services yet.</p>}</fieldset>
        <fieldset disabled={busy}><legend><span>02</span>Your preferred schedule</legend><div className="flow-field-grid">
          <label className="flow-field" htmlFor="plan-date">Preferred date<input id="plan-date" type="date" required min={todayInIndia()} value={plan.date} onInput={(event) => update("date", event.currentTarget.value)} onChange={(event) => update("date", event.target.value)} /></label>
          <label className="flow-field" htmlFor="plan-time">Preferred time (IST)<input id="plan-time" type="time" required value={plan.time} onInput={(event) => update("time", event.currentTarget.value)} onChange={(event) => update("time", event.target.value)} /></label>
        </div><p className="booking-preference-note">All times are in India Standard Time. A suitable muhurat and actual availability need to be confirmed separately.</p></fieldset>
        {plan.pooja_type && plan.date && plan.time && <div className="booking-selected" aria-live="polite"><p className="flow-eyebrow">YOUR PLAN AT A GLANCE</p><p><strong>{plan.pooja_type}</strong> with {pandit.name}</p><p>{formatPlanDate(plan.date)} · {formatPlanTime(plan.time)} IST</p></div>}
        <Feedback title="A personal plan, not a confirmed booking">Saved only on this device. This does not send a request to Pandit Ji, reserve a time slot or collect a payment.</Feedback>
        {(validationError || error) && <Feedback type="error" title="Your plan could not be saved">{validationError || error}</Feedback>}
        <button type="submit" disabled={busy || !services.length} className="flow-button flow-button--full">{busy ? "Saving your plan…" : "Save puja plan"}<ArrowRight size={17} aria-hidden="true" /></button>
      </form>
    </section>
  );
}
