import { useEffect, useState } from "react";

export default function useCountdown(until) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    setNow(Date.now());
    if (!until) return;
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [until]);
  return Math.max(0, Math.ceil((until - now) / 1000));
}
