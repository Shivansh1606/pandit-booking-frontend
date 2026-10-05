//frontend/src/pages/About.jsx
import Seo from "@/components/Seo";
import AboutCtaSection from "@/components/about/AboutCtaSection";
import AboutHero from "@/components/about/AboutHero";
import AboutHighlights from "@/components/about/AboutHighlights";
import CommunitySection from "@/components/about/CommunitySection";
import OurPurposeSection from "@/components/about/OurPurposeSection";
import PlatformJourneySection from "@/components/about/PlatformJourneySection";
import PlatformStorySection from "@/components/about/PlatformStorySection";
import ValuesSection from "@/components/about/ValuesSection";
import AboutTrustSection from "@/components/about/AboutTrustSection";
import { aboutStructuredData } from "@/data/aboutContent";
import "@/styles/about-app.css";

const aboutTitle = "About Hawan Karao | Online Pandit Ji Booking for Puja";
const aboutDescription =
  "Discover the purpose behind Hawan Karao: connecting families with Pandit Ji for puja, hawan and Hindu ceremonies through thoughtful, tradition-first discovery.";

export default function About() {
  return (
    <>
      <Seo
        title={aboutTitle}
        description={aboutDescription}
        structuredData={aboutStructuredData}
      />

      <div className="about-experience">
        <div className="about-container">
          <AboutHero />
          <AboutHighlights />
          <PlatformStorySection />
          <OurPurposeSection />
          <PlatformJourneySection />
          <ValuesSection />
          <CommunitySection />
          <AboutTrustSection />
          <AboutCtaSection />
          <div className="about-signoff">
            <span aria-hidden="true">॥</span>
            <p>Traditions connect us. Care brings us closer.</p>
            <strong>Hawan Karao</strong>
          </div>
        </div>
      </div>
    </>
  );
}
