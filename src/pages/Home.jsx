import { useState } from "react";
import Seo from "@/components/Seo";
import CityPicker from "@/components/home/CityPicker";
import HomeDiscovery from "@/components/home/HomeDiscovery";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import FeaturedRituals from "@/components/home/FeaturedRituals";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import HomeSupport from "@/components/home/HomeSupport";
import FaqSection from "@/components/home/FaqSection";
import { homeStructuredData } from "@/data/homeContent";
import "@/styles/home-app.css";

export default function Home() {
  const [city, setCity] = useState("");
  const [cityPickerOpen, setCityPickerOpen] = useState(false);

  return (
    <>
      <Seo title="Book Pandit Ji Online for Puja & Hawan | Hawan Karao" description="Find experienced Pandit Ji by city, language and ritual. Explore Griha Pravesh, Vivah Sanskar, Ganesh Puja, Hawan and other Hindu puja services." structuredData={homeStructuredData} />
      <div className="home-experience">
        <div className="home-container">
          <HomeDiscovery city={city} onChooseCity={() => setCityPickerOpen(true)} />
          <HeroSection city={city} />
          <ServicesSection city={city} />
          <FeaturedRituals city={city} />
          <HowItWorksSection />
          <HomeSupport />
          <FaqSection />
          <div className="home-signoff"><span aria-hidden="true">॥</span><p>For the moments that bring us together.</p><strong>Hawan Karao</strong></div>
        </div>
      </div>
      <CityPicker open={cityPickerOpen} city={city} onClose={() => setCityPickerOpen(false)} onSelect={setCity} />
    </>
  );
}
