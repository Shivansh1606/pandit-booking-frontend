import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Seo from "@/components/Seo";
import CityPicker from "@/components/home/CityPicker";
import ServiceDiscovery from "@/components/services/ServiceDiscovery";
import RitualCategories from "@/components/services/RitualCategories";
import PanditDirectory from "@/components/services/PanditDirectory";
import ServiceGuide, { ServicePlanningBanner } from "@/components/services/ServiceGuide";
import { directoryUrlParams } from "@/components/services/directoryUtils";
import "@/styles/services-app.css";
import "@/styles/app-flows.css";

export default function SearchPandits() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [cityPickerOpen, setCityPickerOpen] = useState(false);
  const city = (searchParams.get("city") || "").trim().slice(0, 120);
  const puja = (searchParams.get("puja") || "").trim().slice(0, 100);
  const language = (searchParams.get("language") || "").trim().slice(0, 80);
  const sort = ["experience", "name"].includes(searchParams.get("sort")) ? searchParams.get("sort") : "default";
  const updateFilters = (changes) => setSearchParams((current) => directoryUrlParams(current, changes));
  const clearFilters = () => updateFilters({ city: "", puja: "", language: "", sort: "" });

  return (
    <>
      <Seo
        title="Our Puja Services & Pandit Ji Profiles | Hawan Karao"
        description="Explore puja, hawan and Hindu ceremony services. Find Pandit Ji by city, ritual, language and experience, and plan your next meaningful beginning."
        noIndex
      />
      <div className="services-experience">
        <div className="services-container">
          <ServiceDiscovery city={city} puja={puja} onChooseCity={() => setCityPickerOpen(true)} onSearch={(value) => updateFilters({ puja: value })} />
          <RitualCategories puja={puja} onSelect={(value) => updateFilters({ puja: value })} />
          <ServicePlanningBanner />
          <section className="flow-card shadow-sm my-6"><h2>Know the scope before you request.</h2><p className="flow-card-description">Browse published service details, preparation guidance and activated local offerings. Final price and availability are agreed through your quote.</p><Link className="flow-button mt-4" to="/services">Explore the service catalogue</Link></section>
          <PanditDirectory key={JSON.stringify([city, puja, language, sort])} city={city} puja={puja} language={language} sort={sort} onChange={updateFilters} onClear={clearFilters} />
          <ServiceGuide />
          <div className="services-signoff"><span aria-hidden="true">॥</span><p>A thoughtful start to every sacred occasion.</p><strong>Hawan Karao</strong></div>
        </div>
      </div>
      <CityPicker open={cityPickerOpen} city={city} onClose={() => setCityPickerOpen(false)} onSelect={(value) => updateFilters({ city: value })} />
    </>
  );
}
