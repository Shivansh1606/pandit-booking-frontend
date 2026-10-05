/* eslint-disable react/prop-types */
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ritualSearchUrl, ritualShortcuts } from "./homeDiscoveryData";

export default function ServicesSection({ city = "" }) {
  return (
    <section id="puja-services" className="home-section" aria-labelledby="rituals-heading">
      <div className="home-section-heading">
        <div><p className="home-eyebrow">A RITUAL FOR EVERY CHAPTER</p><h2 id="rituals-heading">What are you planning?</h2></div>
        <Link className="home-text-link" to={ritualSearchUrl(city)}>View all <ArrowUpRight size={16} /></Link>
      </div>
      <div className="home-shortcuts">
        {ritualShortcuts.map(({ name, caption, query, icon: Icon, tone }) => (
          <Link to={ritualSearchUrl(city, query)} key={name} className="home-shortcut" aria-label={`Find Pandit Ji for ${name}`}>
            <span className={`home-shortcut__icon home-tone--${tone}`}><Icon size={27} strokeWidth={1.5} aria-hidden="true" /></span>
            <h3>{name}</h3>
            <p>{caption}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
