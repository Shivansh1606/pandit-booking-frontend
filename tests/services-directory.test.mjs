import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanList, directoryUrlParams, filterAndSortPandits, mergePanditPages } from "../src/components/services/directoryUtils.js";

// Synthetic fixtures: these tests never create or change live Pandit profiles.
const profiles = [
  { id: "a", name: "Example B", experience: 2, languages: ["Hindi"], pooja_types: ["Hawan", "Ganesh Puja"] },
  { id: "b", name: "Example A", experience: 8, languages: ["Hindi", "English"], pooja_types: ["Griha Pravesh"] },
  { id: "c", name: "Example C", experience: null, languages: null, pooja_types: [] },
];

test("empty filters include profiles even when their optional arrays are empty", () => {
  assert.equal(filterAndSortPandits(profiles).length, 3);
  assert.deepEqual(cleanList(null), []);
  assert.deepEqual(cleanList([" Hindi ", "", null, "Hindi"]), ["Hindi"]);
});

test("puja search is trimmed and case-insensitive; language matches exactly", () => {
  assert.deepEqual(filterAndSortPandits(profiles, { puja: " HAWAN ", language: "hindi" }).map((p) => p.id), ["a"]);
  assert.deepEqual(filterAndSortPandits(profiles, { language: "English" }).map((p) => p.id), ["b"]);
  assert.equal(filterAndSortPandits(profiles, { language: "Hin" }).length, 0);
  assert.equal(filterAndSortPandits(profiles, { puja: "Vivah" }).length, 0);
});

test("sorts a copy by experience or name without changing API order", () => {
  assert.deepEqual(filterAndSortPandits(profiles, { sort: "experience" }).map((p) => p.id), ["b", "a", "c"]);
  assert.deepEqual(filterAndSortPandits(profiles, { sort: "name" }).map((p) => p.id), ["b", "a", "c"]);
  assert.deepEqual(profiles.map((p) => p.id), ["a", "b", "c"]);
});

test("URL filters preserve other parameters, encode input and remove cleared values", () => {
  const current = new URLSearchParams("city=Noida&puja=Hawan&source=home");
  const next = directoryUrlParams(current, { city: "Delhi & NCR", language: " Hindi ", puja: "", sort: "default" });
  assert.equal(next.get("city"), "Delhi & NCR");
  assert.equal(next.get("language"), "Hindi");
  assert.equal(next.get("source"), "home");
  assert.equal(next.has("puja"), false);
  assert.equal(next.has("sort"), false);
  assert.equal(current.get("puja"), "Hawan");
  assert.match(next.toString(), /Delhi\+%26\+NCR/);
});

test("merges pagination without duplicate cards and keeps fresh profile information", () => {
  const merged = mergePanditPages(profiles.slice(0, 2), [{ ...profiles[1], experience: 9 }, profiles[2]]);
  assert.deepEqual(merged.map((p) => p.id), ["a", "b", "c"]);
  assert.equal(merged[1].experience, 9);
  assert.equal(profiles[1].experience, 8);
});
