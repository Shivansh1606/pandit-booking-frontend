/* eslint-disable react/prop-types */
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import { featuredRituals, ritualSearchUrl } from "./homeDiscoveryData";

export default function FeaturedRituals({ city = "" }) {
  return (
    <section className="home-section" aria-labelledby="featured-heading">
      <div className="home-section-heading"><div><p className="home-eyebrow">MAKE THE MOMENT MEANINGFUL</p><h2 id="featured-heading">For your next beginning</h2></div><span className="home-swipe-hint"><MoveHorizontal size={17} aria-hidden="true" />Swipe</span></div>
      <div className="home-ritual-rail" role="region" aria-label="Ceremonies to explore" tabIndex={0}>
        {featuredRituals.map((ritual) => (
          <Link key={ritual.name} to={ritualSearchUrl(city, ritual.query)} className="home-ritual-card">
            <div className="home-ritual-card__image"><img src={ritual.image} alt={ritual.alt} loading="lazy" decoding="async" width="640" height="400" /><span>{ritual.category}</span></div>
            <div className="home-ritual-card__content"><div className="flex items-center justify-between gap-2"><h3>{ritual.name}</h3><span className="home-card-arrow"><ArrowUpRight size={18} aria-hidden="true" /></span></div><p>{ritual.description}</p></div>
          </Link>
        ))}
      </div>
    </section>
  );
}
