export const normalize = (value) => String(value ?? "").trim().toLocaleLowerCase();
export const cleanList = (value) => Array.isArray(value)
  ? [...new Set(value.filter((item) => typeof item === "string").map((item) => item.trim()).filter(Boolean))]
  : [];

export function filterAndSortPandits(pandits, { puja = "", language = "", sort = "default" } = {}) {
  const pujaTerm = normalize(puja);
  const languageTerm = normalize(language);
  const matches = pandits.filter((pandit) => (
    (!pujaTerm || cleanList(pandit.pooja_types).some((type) => normalize(type).includes(pujaTerm)))
    && (!languageTerm || cleanList(pandit.languages).some((item) => normalize(item) === languageTerm))
  ));
  if (sort === "experience") matches.sort((a, b) => (Number(b.experience) || 0) - (Number(a.experience) || 0));
  if (sort === "name") matches.sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
  return matches;
}

export function mergePanditPages(existing, incoming) {
  return [...new Map([...existing, ...incoming].map((profile) => [profile.id, profile])).values()];
}

export function directoryUrlParams(current, changes) {
  const next = new URLSearchParams(current);
  Object.entries(changes).forEach(([key, value]) => {
    const cleaned = String(value ?? "").trim();
    if (!cleaned || (key === "sort" && cleaned === "default")) next.delete(key);
    else next.set(key, cleaned);
  });
  return next;
}
