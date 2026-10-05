import test from "node:test";
import assert from "node:assert/strict";
import { extractErrorMessage, fetchWithTimeout, retryAfterSeconds } from "../src/services/apiErrors.js";

test("API errors handle field errors without displaying server HTML", () => {
  assert.equal(extractErrorMessage({ detail: "Try again." }), "Try again.");
  assert.equal(extractErrorMessage({ phone: ["Invalid mobile."] }), "Invalid mobile.");
  assert.doesNotMatch(extractErrorMessage("<html>private server traceback</html>"), /html|traceback/);
  assert.equal(extractErrorMessage({ detail: "x".repeat(1000) }).length, 400);
});

test("Retry-After accepts seconds and HTTP dates", () => {
  assert.equal(retryAfterSeconds("60"), 60);
  assert.equal(retryAfterSeconds("-1"), 0);
  assert.equal(retryAfterSeconds("bad"), 0);
  assert.equal(retryAfterSeconds("Fri, 28 Aug 2026 12:01:00 GMT", Date.parse("2026-08-28T12:00:00Z")), 60);
});

test("stalled fetches are aborted by a bounded timeout", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = (_url, { signal }) => new Promise((_resolve, reject) => signal.addEventListener("abort", () => reject(new Error("aborted")), { once: true }));
  try { await assert.rejects(fetchWithTimeout("https://synthetic.invalid", {}, 5), /aborted/); }
  finally { globalThis.fetch = original; }
});

test("caller cancellation is forwarded", async () => {
  const original = globalThis.fetch;
  const controller = new AbortController();
  controller.abort();
  globalThis.fetch = async (_url, { signal }) => {
    assert.equal(signal.aborted, true);
    return "cancelled";
  };
  try { assert.equal(await fetchWithTimeout("https://synthetic.invalid", { signal: controller.signal }), "cancelled"); }
  finally { globalThis.fetch = original; }
});
