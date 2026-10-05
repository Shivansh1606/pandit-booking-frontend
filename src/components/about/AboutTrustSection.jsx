import { Plus, ShieldCheck } from "lucide-react";
import { aboutQuestions } from "@/data/aboutContent";
import AboutSectionHeading from "./AboutSectionHeading";

export default function AboutTrustSection() {
  return (
    <section className="about-section about-trust" aria-labelledby="trust-heading">
      <div>
        <span className="about-icon about-icon--sage"><ShieldCheck size={24} aria-hidden="true" /></span>
        <AboutSectionHeading
          id="trust-heading"
          eyebrow="GOOD CONNECTIONS START WITH CLARITY"
          title="Know what to expect."
          description="A few things worth understanding before you plan a ceremony or join the platform."
        />
      </div>
      <div className="about-questions">
        {aboutQuestions.map(({ question, answer }) => (
          <details key={question} className="about-question shadow-sm">
            <summary>{question}<Plus size={18} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
