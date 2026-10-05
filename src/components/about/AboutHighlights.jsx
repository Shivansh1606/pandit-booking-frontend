import { ArrowDown } from "lucide-react";
import { aboutHighlights } from "@/data/aboutContent";

export default function AboutHighlights() {
  return (
    <nav className="about-shortcuts" aria-label="Explore this About page">
      {aboutHighlights.map(({ title, caption, href, icon: Icon, tone }) => (
        <a key={href} href={href} className="about-shortcut shadow-sm">
          <span className={`about-icon about-icon--${tone}`}><Icon size={23} strokeWidth={1.6} aria-hidden="true" /></span>
          <span><strong>{title}</strong><small>{caption}</small></span>
          <ArrowDown className="about-shortcut__arrow" size={16} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
