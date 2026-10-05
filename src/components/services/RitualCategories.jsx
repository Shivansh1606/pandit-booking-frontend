/* eslint-disable react/prop-types */
import { LayoutGrid, MoveHorizontal } from "lucide-react";
import { ritualShortcuts } from "@/components/home/homeDiscoveryData";
import { normalize } from "./directoryUtils";

export default function RitualCategories({ puja, onSelect }) {
  const categories = [{ name: "All pujas", query: "", caption: "Explore rituals", icon: LayoutGrid, tone: "neutral" }, ...ritualShortcuts];
  return (
    <section className="services-categories" aria-labelledby="ritual-categories-heading">
      <div className="services-section-heading"><h2 id="ritual-categories-heading">What are you planning?</h2><span className="services-swipe-hint"><MoveHorizontal size={16} aria-hidden="true" />Swipe to explore</span></div>
      <div className="services-category-rail" role="group" aria-label="Filter by ritual">
        {categories.map(({ name, query, caption, icon: Icon, tone }) => (
          <button key={name} type="button" className="services-category shadow-sm" aria-pressed={normalize(puja) === normalize(query)} onClick={() => onSelect(query)}>
            <span className={`services-category__icon services-tone--${tone}`}><Icon size={23} strokeWidth={1.6} aria-hidden="true" /></span>
            <strong>{name}</strong><small>{caption}</small>
          </button>
        ))}
      </div>
    </section>
  );
}
