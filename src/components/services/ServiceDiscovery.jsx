/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, MapPin, Search, X } from "lucide-react";

export default function ServiceDiscovery({ city, puja, onChooseCity, onSearch }) {
  const [query, setQuery] = useState(puja);
  useEffect(() => setQuery(puja), [puja]);

  return (
    <section className="services-discovery" aria-labelledby="services-heading">
      <div className="services-title-row">
        <div><p className="services-eyebrow">OUR PUJA SERVICES</p><h1 id="services-heading">Find your sacred beginning.</h1></div>
        <button type="button" className="services-location" onClick={onChooseCity} aria-label={`Choose service city. Current selection: ${city || "All cities"}`}>
          <MapPin size={18} aria-hidden="true" /><span>{city || "All cities"}</span><ChevronDown size={14} aria-hidden="true" />
        </button>
      </div>
      <p className="services-intro">Explore rituals and find Pandit Ji for the moments that matter.</p>
      <form className="services-search shadow-sm" role="search" onSubmit={(event) => { event.preventDefault(); onSearch(query); }}>
        <Search size={21} aria-hidden="true" />
        <label className="sr-only" htmlFor="services-search">Search by puja or ceremony</label>
        <input id="services-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search puja, hawan or ceremony" maxLength={100} autoComplete="off" enterKeyHint="search" />
        {query && <button type="button" className="services-search__clear" aria-label="Clear puja search" onClick={() => { setQuery(""); onSearch(""); }}><X size={17} /></button>}
        <button type="submit" className="services-search__submit" aria-label="Search Pandit profiles"><span>Search</span><ArrowUpRight size={21} aria-hidden="true" /></button>
      </form>
    </section>
  );
}
