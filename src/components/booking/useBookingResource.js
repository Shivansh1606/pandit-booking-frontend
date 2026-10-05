import { useCallback, useEffect, useRef, useState } from "react";
import { apiRequest } from "@/services/apiClient";
import { sendBookingCommand } from "@/services/bookingApi";

export function useBookingResource(path, auth = true) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);
  const refresh = useCallback(() => setAttempt((value) => value + 1), []);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setLoading(true); setError(""); setData(null);
    apiRequest(path, { auth, signal: controller.signal })
      .then((value) => { if (active) setData(value); })
      .catch((failure) => { if (active) setError(failure.message || "Check your connection and try again."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; controller.abort(); };
  }, [path, auth, attempt]);
  return { data, error, loading, refresh, setData };
}

export function useBookingCommand() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pending = useRef(false);
  const retry = useRef(null);
  const mounted = useRef(true);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  async function run(path, payload, onSuccess) {
    if (pending.current) return;
    pending.current = true; setBusy(true); setError("");
    try {
      const signature = JSON.stringify([path, payload]);
      if (retry.current?.signature !== signature) retry.current = { signature, key: crypto.randomUUID() };
      const data = await sendBookingCommand(path, payload, retry.current.key);
      retry.current = null;
      if (mounted.current) onSuccess(data);
    } catch (failure) {
      if (failure.status && failure.status < 500) retry.current = null;
      if (mounted.current) setError(failure.status ? failure.message : "We could not confirm the result. Retry the same action, or check My Bookings before starting another request.");
    } finally {
      pending.current = false;
      if (mounted.current) setBusy(false);
    }
  }
  return { run, busy, error, setError };
}

export function useServerCountdown(expiresAt, serverTime) {
  const [seconds, setSeconds] = useState(null);
  useEffect(() => {
    const remaining = new Date(expiresAt).getTime() - new Date(serverTime).getTime();
    const started = performance.now();
    const tick = () => setSeconds(Math.max(0, Math.ceil((remaining - (performance.now() - started)) / 1000)));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [expiresAt, serverTime]);
  return Number.isFinite(seconds) ? seconds : null;
}
