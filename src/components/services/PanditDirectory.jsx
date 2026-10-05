/* eslint-disable react/prop-types */
import { useMemo } from "react";
import { ChevronDown, RefreshCw } from "lucide-react";
import usePanditDirectory from "./usePanditDirectory";
import { cleanList } from "./directoryUtils";
import DirectoryFilters from "./DirectoryFilters";
import DirectoryState, { DirectorySkeleton } from "./DirectoryState";
import PanditCard from "./PanditCard";

export default function PanditDirectory({ city, puja, language, sort, onChange, onClear }) {
  const { profiles, count, loading, loadingMore, hasMore, error, retry, loadMore } = usePanditDirectory({ city, puja, language, sort });
  const matches = profiles;
  const languages = useMemo(() => [...new Set(["Hindi", "English", "Sanskrit", "Marathi", "Tamil", "Telugu", "Bengali", "Gujarati", "Kannada", "Malayalam", "Punjabi", language, ...profiles.flatMap((profile) => cleanList(profile.languages))].filter(Boolean))].sort((a, b) => a.localeCompare(b)), [profiles, language]);
  const hasFilters = Boolean(city || puja || language);
  const status = loading ? "Loading Pandit profiles…" : error === "initial" ? "Profiles currently unavailable" : `${count} ${count === 1 ? "profile" : "profiles"} found`;

  return (
    <section className="services-directory" aria-labelledby="directory-heading">
      <div className="services-section-heading services-directory__heading"><div><p className="services-eyebrow">FIND YOUR PANDIT JI</p><h2 id="directory-heading">Guidance for your ceremony</h2></div></div>
      <DirectoryFilters city={city} puja={puja} language={language} sort={sort} languages={languages} onChange={onChange} onClear={onClear} />
      <p className="services-result-count" role="status" aria-live="polite" aria-atomic="true">{status}{!loading && error !== "initial" && <span> · {city || "All cities"}</span>}</p>
      {hasMore && !loading && <p className="services-pagination-note">Showing {profiles.length} of {count} matches. Filters and ordering apply to the complete server directory.</p>}
      <div aria-busy={loading}>
        {loading ? <DirectorySkeleton /> : error === "initial" ? <DirectoryState type="error" onRetry={retry} /> : matches.length ? <div className="services-results-grid">{matches.map((pandit) => <PanditCard key={pandit.id} pandit={pandit} />)}</div> : <DirectoryState type="empty" hasFilters={hasFilters} hasMore={hasMore} onClear={onClear} />}
      </div>
      {error === "more" ? <div className="services-more-error" role="alert"><p>More profiles couldn’t be loaded. The profiles above are still available to explore.</p><button type="button" className="services-button services-button--secondary" onClick={retry}><RefreshCw size={16} aria-hidden="true" />Retry loading more</button></div> : hasMore && !loading && <div className="services-load-more"><button type="button" className="services-button services-button--secondary" onClick={loadMore} disabled={loadingMore}>{loadingMore ? "Loading more profiles…" : "Load more profiles"}<ChevronDown size={17} aria-hidden="true" /></button><span className="sr-only" role="status">{loadingMore ? "Loading more Pandit profiles" : ""}</span></div>}
      <p className="services-directory-note">Check activated offerings on each profile. Review dates, samagri and charges in your quote before accepting a temporary hold.</p>
    </section>
  );
}
