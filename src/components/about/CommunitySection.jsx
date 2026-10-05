import { useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { communitySupport } from "@/data/aboutContent";
import AboutSectionHeading from "./AboutSectionHeading";

export default function CommunitySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = useRef([]);

  const handleTabKeyDown = (event, index) => {
    const lastIndex = communitySupport.length - 1;
    const nextIndex = {
      ArrowRight: index === lastIndex ? 0 : index + 1,
      ArrowLeft: index === 0 ? lastIndex : index - 1,
      Home: 0,
      End: lastIndex,
    }[event.key];
    if (nextIndex === undefined) return;
    event.preventDefault();
    setActiveIndex(nextIndex);
    tabs.current[nextIndex]?.focus();
  };

  return (
    <section id="our-community" className="about-section" aria-labelledby="community-heading">
      <AboutSectionHeading id="community-heading" eyebrow="TWO SIDES. ONE COMMUNITY." title="Built around the people we connect." />
      <div className="about-community shadow-sm">
        <div className="about-community-tabs" role="tablist" aria-label="Who Hawan Karao is for">
          {communitySupport.map(({ id, label, icon: Icon }, index) => (
            <button
              key={id}
              ref={(element) => { tabs.current[index] = element; }}
              id={`community-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              aria-controls={`community-panel-${id}`}
              tabIndex={activeIndex === index ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              <Icon size={18} aria-hidden="true" />{label}
            </button>
          ))}
        </div>
        {communitySupport.map(({ id, eyebrow, title, description, points, action, to, icon: Icon }, index) => (
          <div
            key={id}
            id={`community-panel-${id}`}
            className="about-community-panel"
            role="tabpanel"
            aria-labelledby={`community-tab-${id}`}
            hidden={activeIndex !== index}
            tabIndex={0}
          >
            <div className="about-community-panel__intro">
              <span className="about-icon about-icon--peach"><Icon size={25} aria-hidden="true" /></span>
              <p className="about-eyebrow">{eyebrow}</p>
              <h3>{title}</h3>
              <p className="about-community-panel__description">{description}</p>
            </div>
            <div className="about-community-panel__actions">
              <ul>{points.map((point) => <li key={point}><Check size={17} aria-hidden="true" /><span>{point}</span></li>)}</ul>
              <Link className="about-button" to={to}>{action}<ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
