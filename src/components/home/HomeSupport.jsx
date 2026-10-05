import { ArrowRight, Check, ChevronDown, HeartHandshake, PhoneCall, Sprout } from "lucide-react";
import { Link } from "react-router-dom";

export default function HomeSupport() {
  return (
    <section className="home-section" aria-label="Puja planning and support">
      <div className="home-planning-grid">
        <div className="home-preparation">
          <div className="home-preparation__heading"><span className="home-preparation__icon"><Sprout size={24} strokeWidth={1.5} /></span><span className="text-xs font-semibold uppercase tracking-widest">A little preparation goes a long way</span></div>
          <h2>Be present for the puja.<br />Plan the little things ahead.</h2>
          <p>Speak with your Pandit Ji about your family customs, preferred language and samagri before the ceremony.</p>
          <details className="home-checklist"><summary>Your puja planning checklist <ChevronDown size={17} /></summary><ul>{["Share the venue, date and time you have in mind.", "Discuss your family traditions and preferred language.", "Confirm samagri, ceremony details and charges directly."].map((item) => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul></details>
        </div>
        <div className="home-help-card">
          <span className="home-help-card__icon"><HeartHandshake size={27} strokeWidth={1.5} /></span>
          <p className="home-eyebrow">SOME GUIDANCE HELPS</p><h2>Not sure where to begin?</h2><p>Tell us what you’re planning. Reach out for help choosing your next step.</p>
          <a className="home-help-link" href="tel:+917078496801"><PhoneCall size={17} />Talk to our team <ArrowRight size={17} className="ml-auto" /></a>
          <Link className="home-partner-link" to="/register-as-pandit"><span>Are you a Pandit Ji?<strong>Join our community</strong></span><ArrowRight size={18} /></Link>
        </div>
      </div>
    </section>
  );
}
