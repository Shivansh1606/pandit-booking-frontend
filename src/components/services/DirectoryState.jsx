/* eslint-disable react/prop-types */
import { CloudOff, Compass, RefreshCw, Search } from "lucide-react";

export function DirectorySkeleton() {
  return (
    <div className="services-results-grid" aria-hidden="true">
      {[0, 1, 2].map((item) => <div className="services-skeleton shadow-sm" key={item}><div className="services-skeleton__head"><span /><div><i /><i /></div></div><i /><i /><div className="services-skeleton__tags"><i /><i /></div><i className="services-skeleton__button" /></div>)}
    </div>
  );
}

export default function DirectoryState({ type, hasFilters, hasMore, onClear, onRetry }) {
  const isError = type === "error";
  const Icon = isError ? CloudOff : hasFilters ? Search : Compass;
  return (
    <div className="services-empty shadow-sm" role={isError ? "alert" : undefined}>
      <span className="services-empty__icon"><Icon size={28} strokeWidth={1.5} aria-hidden="true" /></span>
      <h3>{isError ? "Profiles are taking a little longer." : hasMore ? "No matches in the profiles loaded so far." : hasFilters ? "Let’s try a different search." : "No approved profiles available yet."}</h3>
      <p>{isError ? "We couldn’t load Pandit profiles right now. Please try again. Your search choices are still here." : hasMore ? "Load more profiles below, or adjust your puja and language preferences." : hasFilters ? "No profiles match these choices right now. Try another city, ritual or language to explore more options." : "Only active, approved Pandit profiles with reviewed identity evidence appear here. Explore the rituals above or contact our team for planning guidance."}</p>
      {isError ? <button type="button" className="services-button" onClick={onRetry}><RefreshCw size={17} aria-hidden="true" />Try again</button> : hasFilters ? <button type="button" className="services-button services-button--secondary" onClick={onClear}>Clear filters & explore</button> : <a className="services-button services-button--secondary" href="tel:+917078496801">Get planning help</a>}
    </div>
  );
}
