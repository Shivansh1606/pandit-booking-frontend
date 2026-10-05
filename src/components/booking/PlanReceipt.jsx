/* eslint-disable react/prop-types */
import { formatPlanDate, formatPlanTime } from "./bookingUtils";

export default function PlanReceipt({ plan, pandit }) {
  return <section className="flow-card confirmation-receipt">
    <p className="flow-eyebrow">YOUR PERSONAL PUJA PLAN</p><h2 className="mt-2">{plan.pooja_type}</h2><p className="mt-2 text-sm text-stone-600">{pandit?.name ? `With ${pandit.name}` : "Pandit profile currently unavailable"}</p>
    <dl className="profile-details">
      <div><dt>Preferred date</dt><dd>{formatPlanDate(plan.date)}</dd></div>
      <div><dt>Preferred time</dt><dd>{formatPlanTime(plan.time)} IST</dd></div>
      <div><dt>Pandit’s service city</dt><dd>{pandit?.location || "Not provided"}</dd></div>
      <div><dt>Booking status</dt><dd>Not confirmed</dd></div>
    </dl>
    <p className="booking-preference-note">The service city is not a confirmed venue. Final arrangements must be agreed directly with Pandit Ji.</p>
    <div className="confirmation-reference">Local plan reference<code>{plan.id}</code></div>
  </section>;
}
