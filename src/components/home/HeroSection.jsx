/* eslint-disable react/prop-types */
import { ArrowRight, BadgeCheck, Languages, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { ritualSearchUrl } from "./homeDiscoveryData";

export default function HeroSection({ city = "" }) {
  return (
    <section className="home-hero" aria-labelledby="home-heading">
      <div className="home-hero__content">
        <span className="home-hero__eyebrow"><span aria-hidden="true" />TRADITIONS, MADE SIMPLE</span>
        <h1 id="home-heading">Book Pandit Ji.<br /><span>Keep traditions close.</span></h1>
        <p>A new home. A family celebration. Find the right guidance for every sacred beginning.</p>
        <Link to={ritualSearchUrl(city)} className="home-primary-button home-hero__cta">Find my Pandit Ji <ArrowRight size={17} /></Link>
      </div>
      <div className="home-hero__visual">
        <img src="/images/service-6.jpg" alt="A puja kalash with coconut, mango leaves and marigold flowers" fetchpriority="high" width="1200" height="720" />
        <div className="home-hero__image-label"><span className="text-lg" aria-hidden="true">॥</span><span>Rooted in tradition.<br /><strong>Made for today.</strong></span></div>
      </div>
      <div className="home-trust-row" aria-label="Explore with confidence">
        <span><BadgeCheck size={17} />Reviewed profiles</span>
        <span><Languages size={17} />Your language</span>
        <span><MapPin size={17} />Local discovery</span>
      </div>
    </section>
  );
}
