import { platformValues } from "@/data/aboutContent";
import AboutSectionHeading from "./AboutSectionHeading";

export default function ValuesSection() {
  return (
    <section id="our-values" className="about-section" aria-labelledby="values-heading">
      <AboutSectionHeading id="values-heading" eyebrow="WHAT STAYS AT THE HEART" title="Modern convenience. Timeless values." />
      <div className="about-values">
        {platformValues.map(({ title, description, icon: Icon, tone }) => (
          <article key={title} className="about-value shadow-sm">
            <span className={`about-icon about-icon--${tone}`}><Icon size={23} strokeWidth={1.6} aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
