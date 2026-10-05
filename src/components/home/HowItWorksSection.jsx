import { ArrowRight, CalendarDays, Search, UserRoundCheck } from "lucide-react";

const steps = [
  { title: "Find your ritual", text: "Choose a puja and the city where you need a Pandit Ji.", icon: Search },
  { title: "Meet your Pandit Ji", text: "Explore experience, languages and ritual expertise.", icon: UserRoundCheck },
  { title: "Plan the details", text: "Discuss your date, family customs and samagri.", icon: CalendarDays },
];

export default function HowItWorksSection() {
  return (
    <section className="home-journey" id="how-it-works" aria-labelledby="journey-heading">
      <div className="home-section-heading"><div><p className="home-eyebrow">LESS PLANNING. MORE PEACE.</p><h2 id="journey-heading">A simple path to your puja</h2></div><span className="home-small-label">3 easy steps</span></div>
      <ol className="home-journey__steps">
        {steps.map(({ title, text, icon: Icon }, index) => (
          <li key={title}><div className="home-journey__number"><Icon size={21} aria-hidden="true" /><span>0{index + 1}</span></div><div><h3>{title}</h3><p>{text}</p></div>{index < steps.length - 1 && <ArrowRight className="home-journey__arrow" size={18} aria-hidden="true" />}</li>
        ))}
      </ol>
    </section>
  );
}
