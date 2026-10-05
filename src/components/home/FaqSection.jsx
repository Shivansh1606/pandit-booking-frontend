import { Plus } from "lucide-react";
import { frequentlyAskedQuestions } from "@/data/homeContent";

export default function FaqSection() {
  return (
    <section className="home-section home-faq" id="frequently-asked-questions" aria-labelledby="home-faq-heading">
      <div className="home-section-heading"><div><p className="home-eyebrow">A LITTLE CLARITY</p><h2 id="home-faq-heading">Before your first puja</h2></div></div>
      <div className="home-faq__list">
        {frequentlyAskedQuestions.map(({ question, answer }) => (
          <details key={question} className="home-faq__item">
            <summary>{question}<Plus size={19} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
