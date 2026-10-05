//frontend/src/services/apiClient.js
import { extractErrorMessage, fetchWithTimeout, retryAfterSeconds } from "./apiErrors.js";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? "http://localhost:8000/api/v1" : "/api/v1")
).replace(/\/$/, "");

let accessToken = null;
let refreshPromise = null;
let sessionEpoch = 0;

export class ApiError extends Error {
  constructor(message, status, data, retryAfter = 0) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
    this.retryAfter = retryAfter;
  }
}

async function parseResponse(response, responseType = "auto") {
  if (response.status === 204) return null;
  if (responseType === "blob" && response.ok) return response.blob();
  const contentType = response.headers.get("content-type") || "";
  return contentType.includes("application/json") ? response.json() : response.text();
}

export function setAccessToken(token) {
  sessionEpoch += 1;
  accessToken = token || null;
}

export async function refreshAccessToken() {
  if (!refreshPromise) {
    const epoch = sessionEpoch;
    refreshPromise = fetchWithTimeout(`${API_BASE_URL}/auth/token/refresh/`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest",
      },
      body: "{}",
    })
      .then(async (response) => {
        const data = await parseResponse(response);
        if (epoch !== sessionEpoch) throw new ApiError("Your session changed. Please try again.", 401, null);
        if (!response.ok) {
          accessToken = null;
          throw new ApiError(extractErrorMessage(data), response.status, data, retryAfterSeconds(response.headers.get("Retry-After")));
        }
        accessToken = data.access;
        return accessToken;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

export async function apiRequest(path, options = {}) {
  const {
    auth = false,
    retryOnUnauthorized = true,
    responseType = "auto",
    headers: customHeaders,
    ...fetchOptions
  } = options;

  if (auth && !accessToken) {
    await refreshAccessToken();
  }

  const isFormData = fetchOptions.body instanceof FormData;
  const headers = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...customHeaders,
  };
  if (auth && accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  const response = await fetchWithTimeout(`${API_BASE_URL}${path}`, {
    ...fetchOptions,
    headers,
    credentials: "include",
  });

  if (response.status === 401 && auth && retryOnUnauthorized) {
    accessToken = null;
    await refreshAccessToken();
    return apiRequest(path, { ...options, retryOnUnauthorized: false });
  }

  const data = await parseResponse(response, responseType);
  if (!response.ok) {
    throw new ApiError(extractErrorMessage(data), response.status, data, retryAfterSeconds(response.headers.get("Retry-After")));
  }
  return data;
}

export { API_BASE_URL };
