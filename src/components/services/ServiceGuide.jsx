import { Check, ChevronDown, PhoneCall, Sprout } from "lucide-react";

export function ServicePlanningBanner() {
  return (
    <aside className="services-banner shadow-sm" aria-label="Plan your ceremony">
      <div><p className="services-eyebrow"><Sprout size={15} aria-hidden="true" />A LITTLE PLANNING. A MEANINGFUL PUJA.</p><h2>Your traditions.<br /><span>The right guidance.</span></h2><p>Share your family customs, preferred language and samagri needs with Pandit Ji.</p></div>
      <img src="/images/service-6.jpg" alt="A decorated puja kalash with coconut and marigold flowers" width="1200" height="720" decoding="async" />
    </aside>
  );
}

export default function ServiceGuide() {
  return (
    <section className="services-guide" aria-label="Ceremony planning support">
      <details className="services-checklist shadow-sm">
        <summary><span><span className="services-eyebrow">BEFORE YOU PLAN</span><strong>A few details worth confirming</strong></span><ChevronDown size={20} aria-hidden="true" /></summary>
        <ul>{["Confirm the date, time and venue directly with Pandit Ji.", "Discuss language, family customs and the ceremony’s scope.", "Agree on samagri responsibilities and charges before proceeding."].map((point) => <li key={point}><Check size={17} aria-hidden="true" />{point}</li>)}</ul>
      </details>
      <a className="services-help shadow-sm" href="tel:+917078496801"><span className="services-help__icon"><PhoneCall size={21} aria-hidden="true" /></span><span><strong>Need a little guidance?</strong><small>Talk to our team</small></span><span aria-hidden="true">↗</span></a>
    </section>
  );
}
