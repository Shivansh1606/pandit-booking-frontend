//frontend/src/services/panditService.js
import { apiRequest } from "@/services/apiClient";

export async function getPanditPage({ city = "", puja = "", language = "", sort = "default", page = 1, signal } = {}) {
  const query = new URLSearchParams({ page: String(page) });
  if (city.trim()) query.set("city", city.trim());
  if (puja.trim()) query.set("puja", puja.trim());
  if (language.trim()) query.set("language", language.trim());
  if (sort !== "default") query.set("sort", sort);
  const data = await apiRequest(`/pandits/?${query}`, { signal });
  if (Array.isArray(data)) return { results: data, count: data.length, hasMore: false };
  if (!Array.isArray(data?.results)) throw new Error("Invalid profile response.");
  return { results: data.results, count: data.count, hasMore: Boolean(data.next) };
}

export async function getPandits(city = "") {
  const query = city ? `?city=${encodeURIComponent(city)}` : "";
  const data = await apiRequest(`/pandits/${query}`);
  return Array.isArray(data) ? data : data.results || [];
}

export async function getPanditById(panditId) {
  return apiRequest(`/pandits/${encodeURIComponent(panditId)}/`);
}

export async function registerPandit(profile) {
  const data = await apiRequest("/pandits/register/", {
    method: "POST",
    auth: true,
    body: JSON.stringify({
      experience: Number(profile.experience),
      description: profile.description,
      availability: profile.availability,
      languages: profile.languages,
      pooja_types: profile.pooja_types,
      location: profile.location,
      contact_email: profile.email,
      contact_phone: profile.phone,
      profile_image_url: "",
    }),
  });
  return data;
}

export async function getMyPanditProfile() {
  return apiRequest("/pandits/me/", { auth: true });
}

export async function getMyPanditDocuments() {
  const data = await apiRequest("/pandits/documents/", { auth: true });
  return Array.isArray(data) ? data : data.results || [];
}

export async function uploadPanditDocument({ documentType, identityProofKind = "", file }) {
  const body = new FormData();
  body.append("document_type", documentType);
  if (identityProofKind) body.append("identity_proof_kind", identityProofKind);
  body.append("file", file);
  return apiRequest("/pandits/documents/", { method: "POST", auth: true, body });
}

export async function deletePanditDocument(documentId) {
  return apiRequest(`/pandits/documents/${encodeURIComponent(documentId)}/`, {
    method: "DELETE",
    auth: true,
  });
}

export async function downloadPanditDocument(document) {
  return apiRequest(`/pandits/documents/${encodeURIComponent(document.id)}/download/`, {
    auth: true,
    responseType: "blob",
  });
}
