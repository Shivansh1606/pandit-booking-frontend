import { useEffect, useState } from "react";
import { getPanditPage } from "@/services/panditService";
import { mergePanditPages } from "./directoryUtils";

// Key the caller by all filters so pagination resets when the query changes.
export default function usePanditDirectory({ city, puja, language, sort }) {
  const [page, setPage] = useState(1);
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({ profiles: [], count: 0, loading: true, loadingMore: false, error: "", hasMore: false });

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setState((current) => ({ ...current, loading: page === 1, loadingMore: page > 1, error: "" }));
    getPanditPage({ city, puja, language, sort, page, signal: controller.signal })
      .then((data) => {
        if (!active) return;
        setState((current) => ({
          profiles: page === 1 ? data.results : mergePanditPages(current.profiles, data.results),
          count: data.count, loading: false, loadingMore: false, error: "", hasMore: data.hasMore,
        }));
      })
      .catch(() => {
        if (active) setState((current) => ({ ...current, loading: false, loadingMore: false, error: page === 1 ? "initial" : "more" }));
      });
    return () => { active = false; controller.abort(); };
  }, [city, puja, language, sort, page, attempt]);

  return {
    ...state,
    loadMore: () => { if (!state.loadingMore && state.hasMore) setPage(page + 1); },
    retry: () => setAttempt((current) => current + 1),
  };
}
