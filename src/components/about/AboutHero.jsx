import { ArrowUpRight, Flame } from "lucide-react";
import { Link } from "react-router-dom";

export default function AboutHero() {
  return (
    <section className="about-hero shadow-sm" aria-labelledby="about-heading">
      <div className="about-hero__content">
        <p className="about-eyebrow"><Flame size={15} aria-hidden="true" />ABOUT HAWAN KARAO</p>
        <h1 id="about-heading">Rooted in tradition.<br /><span>Connected by care.</span></h1>
        <p className="about-hero__description">
          We bring families and Pandit Ji closer, making it simpler to find
          guidance for the ceremonies that give life meaning.
        </p>
        <Link className="about-button" to="/searchPandits?city=&puja=">
          Find your Pandit Ji <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <figure className="about-hero__visual">
        <img src="/images/pooja.png" alt="A glowing diya surrounded by flowers and traditional puja offerings" width="1047" height="492" fetchpriority="high" />
        <figcaption><span aria-hidden="true">॥</span>For moments that bring us together.</figcaption>
      </figure>
    </section>
  );
}
