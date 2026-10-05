export function extractErrorMessage(data) {
  if (!data || typeof data !== "object") return "Unable to complete the request. Please try again.";
  const first = (value) => Array.isArray(value) ? value[0] : value;
  const message = first(data.detail) || first(data.non_field_errors) || Object.values(data).map(first).find((value) => typeof value === "string");
  return typeof message === "string" ? message.slice(0, 400) : "Please check the submitted information and try again.";
}

export function retryAfterSeconds(value, now = Date.now()) {
  if (!value) return 0;
  const seconds = Number(value);
  const result = Number.isFinite(seconds) ? seconds : (Date.parse(value) - now) / 1000;
  return Number.isFinite(result) ? Math.max(0, Math.ceil(result)) : 0;
}

export async function fetchWithTimeout(url, options = {}, timeoutMs = 15000) {
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (options.signal?.aborted) abort();
  options.signal?.addEventListener("abort", abort, { once: true });
  const timer = setTimeout(abort, timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
    options.signal?.removeEventListener("abort", abort);
  }
}
