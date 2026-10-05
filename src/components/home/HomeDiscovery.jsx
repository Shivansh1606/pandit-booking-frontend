/* eslint-disable react/prop-types */
import { useState } from "react";
import { ArrowUpRight, ChevronDown, MapPin, Search, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import { ritualSearchUrl } from "./homeDiscoveryData";

export default function HomeDiscovery({ city, onChooseCity }) {
  const { user } = useAuth();
  const [puja, setPuja] = useState("");
  const navigate = useNavigate();

  return (
    <section className="home-discovery" aria-label="Find a puja service">
      <div className="home-greeting">
        <div><p className="flex items-center gap-1.5 text-sm text-stone-500"><Sun size={15} className="text-orange-600" aria-hidden="true" />Namaste{user?.full_name ? `, ${user.full_name.split(" ")[0]}` : ""}</p><p className="mt-1 text-[19px] font-bold tracking-tight text-stone-900 sm:text-2xl">Let’s plan your puja.</p></div>
        <button className="home-location" type="button" onClick={onChooseCity} aria-label={`Choose city. Current selection: ${city || "All cities"}`}><MapPin size={17} className="shrink-0 text-orange-600" aria-hidden="true" /><span className="min-w-0"><span className="hidden text-[10px] font-medium uppercase tracking-wider text-stone-400 sm:block">Your location</span><span className="block max-w-28 truncate text-xs font-semibold sm:max-w-44 sm:text-sm">{city || "Choose city"}</span></span><ChevronDown size={14} className="shrink-0 text-stone-400" /></button>
      </div>
      <form className="home-search" role="search" onSubmit={(event) => { event.preventDefault(); navigate(ritualSearchUrl(city, puja)); }}>
        <Search size={21} className="shrink-0 text-stone-400" aria-hidden="true" />
        <label className="sr-only" htmlFor="home-puja-search">Search puja or ritual</label>
        <input id="home-puja-search" value={puja} onChange={(event) => setPuja(event.target.value)} maxLength={100} placeholder="Search puja, hawan or ceremony" autoComplete="off" enterKeyHint="search" />
        <button type="submit" aria-label="Search Pandit Ji" className="home-search__submit"><span className="hidden sm:inline">Find Pandit Ji</span><ArrowUpRight size={21} aria-hidden="true" /></button>
      </form>
    </section>
  );
}
