import { Quote } from "lucide-react";
import AboutSectionHeading from "./AboutSectionHeading";

export default function PlatformStorySection() {
  return (
    <section id="our-story" className="about-section about-story" aria-labelledby="story-heading">
      <div>
        <AboutSectionHeading id="story-heading" eyebrow="A FAMILIAR STARTING POINT" title="Every meaningful ritual starts with a connection." />
        <blockquote className="about-story__question">
          <Quote size={23} aria-hidden="true" />
          <p>“Where do we find the right Pandit Ji?”</p>
          <span>A question many families know.</span>
        </blockquote>
      </div>
      <div className="about-story__body">
        <p>
          A new home, a wedding, a family puja. These moments bring us together,
          but arranging them can begin with scattered contacts, repeated calls
          and uncertainty about whom to approach.
        </p>
        <p>
          Hawan Karao gives that search a clearer starting point. Discover Pandit
          Ji by city and ritual, learn about their experience and languages, and
          discuss the details that matter to your family.
        </p>
        <p className="about-story__belief">
          The connection is digital. The care, knowledge and traditions remain human.
        </p>
      </div>
    </section>
  );
}
