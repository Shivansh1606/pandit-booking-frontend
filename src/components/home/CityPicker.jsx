/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { Check, MapPin, Search, X } from "lucide-react";
import { citySuggestions } from "./homeDiscoveryData";

export default function CityPicker({ open, city, onClose, onSelect }) {
  const dialog = useRef(null);
  const [query, setQuery] = useState(city);

  useEffect(() => {
    if (!open) return;
    setQuery(city);
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open, city]);

  const selectCity = (value) => {
    onSelect(value.trim());
    onClose();
  };
  const cities = citySuggestions.filter((item) => item.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <dialog
      ref={dialog}
      className="city-picker"
      aria-labelledby="city-picker-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="city-picker__content">
        <div className="city-picker__handle" aria-hidden="true" />
        <div className="flex items-start justify-between gap-4">
          <div><p className="home-eyebrow">A LITTLE CLOSER TO HOME</p><h2 id="city-picker-title" className="mt-2 text-2xl font-bold text-stone-900">Where is your puja?</h2></div>
          <button type="button" onClick={onClose} className="home-icon-button" aria-label="Close city picker"><X size={20} /></button>
        </div>
        <form className="mt-6" onSubmit={(event) => { event.preventDefault(); selectCity(query); }}>
          <label htmlFor="home-city" className="sr-only">Search or enter your city</label>
          <div className="home-city-input"><Search size={19} aria-hidden="true" /><input id="home-city" autoComplete="address-level2" maxLength={120} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search or enter your city" /></div>
          <p className="mb-3 mt-5 text-xs font-semibold uppercase tracking-wider text-stone-500">{query ? "Matching cities" : "Quick picks"}</p>
          <div className="grid grid-cols-2 gap-2">
            {cities.map((item) => <button key={item} type="button" className={`home-city-option ${city === item ? "is-selected" : ""}`} onClick={() => selectCity(item)}><MapPin size={16} aria-hidden="true" /><span>{item}</span>{city === item && <Check size={16} className="ml-auto" />}</button>)}
          </div>
          {query.trim() && <button className="home-primary-button mt-5 w-full" type="submit">Search in {query.trim()}<Check size={18} /></button>}
          <button className="mt-3 min-h-11 w-full text-sm font-semibold text-stone-600 hover:text-orange-700" type="button" onClick={() => selectCity("")}>Browse all cities</button>
          <p className="mt-3 text-center text-xs leading-5 text-stone-500">Availability depends on registered Pandit profiles in each city.</p>
        </form>
      </div>
    </dialog>
  );
}
