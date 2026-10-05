import { platformJourney } from "@/data/aboutContent";
import AboutSectionHeading from "./AboutSectionHeading";

export default function PlatformJourneySection() {
  return (
    <section className="about-section about-journey shadow-sm" aria-labelledby="journey-heading">
      <AboutSectionHeading id="journey-heading" eyebrow="THOUGHTFUL TECHNOLOGY" title="A simpler way to begin." />
      <ol className="about-journey__steps">
        {platformJourney.map(({ title, description, icon: Icon }, index) => (
          <li key={title}>
            <span className="about-journey__icon"><Icon size={22} aria-hidden="true" /><span aria-hidden="true">0{index + 1}</span></span>
            <div><h3>{title}</h3><p>{description}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
