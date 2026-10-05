import { missionAndVision } from "@/data/aboutContent";

export default function OurPurposeSection() {
  return (
    <section className="about-section about-purpose-grid" aria-label="Our mission and vision">
      {missionAndVision.map(({ label, title, description, icon: Icon }, index) => (
        <article key={label} className={`about-purpose shadow-sm ${index === 0 ? "about-purpose--mission" : ""}`}>
          <div className="about-purpose__label"><Icon size={22} aria-hidden="true" /><p>{label}</p></div>
          <h2>{title}</h2>
          <p className="about-purpose__description">{description}</p>
        </article>
      ))}
    </section>
  );
}
