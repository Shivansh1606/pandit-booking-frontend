/* eslint-disable react/prop-types */
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";

export default function DirectoryFilters({ city, puja, language, sort, languages, onChange, onClear }) {
  const applied = [{ key: "city", label: city }, { key: "puja", label: puja }, { key: "language", label: language }].filter((item) => item.label);
  return (
    <>
      <details className="services-refine shadow-sm">
        <summary><span><SlidersHorizontal size={17} aria-hidden="true" />Refine your search{language && <span className="services-refine__count">1</span>}</span><ChevronDown size={17} aria-hidden="true" /></summary>
        <div className="services-refine__fields">
          <label htmlFor="service-language">Preferred language<select id="service-language" value={language} onChange={(event) => onChange({ language: event.target.value })}><option value="">Any language</option>{languages.map((item) => <option value={item} key={item}>{item}</option>)}</select></label>
          <label htmlFor="service-sort">Sort profiles<select id="service-sort" value={sort} onChange={(event) => onChange({ sort: event.target.value })}><option value="default">Default order</option><option value="experience">Most experience</option><option value="name">Name: A–Z</option></select></label>
        </div>
      </details>
      {applied.length > 0 && <div className="services-applied" aria-label="Applied filters">
        {applied.map(({ key, label }) => <button key={key} type="button" onClick={() => onChange({ [key]: "" })} aria-label={`Remove ${key} filter: ${label}`}><span>{label}</span><X size={13} aria-hidden="true" /></button>)}
        <button className="services-clear-all" type="button" onClick={onClear}>Clear all</button>
      </div>}
    </>
  );
}
