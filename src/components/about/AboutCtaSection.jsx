import { ArrowUpRight, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";

export default function AboutCtaSection() {
  return (
    <section className="about-section about-cta shadow-sm" aria-labelledby="about-cta-heading">
      <div>
        <p className="about-eyebrow">YOUR NEXT MEANINGFUL MOMENT</p>
        <h2 id="about-cta-heading">Let’s keep traditions close.</h2>
        <p>Explore puja services, or speak with our team if you need help getting started.</p>
      </div>
      <div className="about-cta__actions">
        <Link className="about-button" to="/searchPandits?city=&puja=">Explore services<ArrowUpRight size={18} aria-hidden="true" /></Link>
        <a className="about-button about-button--secondary" href="tel:+917078496801"><PhoneCall size={17} aria-hidden="true" />Talk to our team</a>
      </div>
    </section>
  );
}
