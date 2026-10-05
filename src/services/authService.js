//frontend/src/services/authService.js
import { apiRequest, setAccessToken } from "@/services/apiClient";

export async function login(credentials) {
  const data = await apiRequest("/auth/login/", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
  setAccessToken(data.access);
  return data.user;
}

export async function requestSignupOtp(phone) {
  return apiRequest("/auth/otp/request/", {
    method: "POST",
    body: JSON.stringify({ phone, purpose: "signup" }),
  });
}

export async function signUp(account) {
  const data = await apiRequest("/auth/signup/", {
    method: "POST",
    body: JSON.stringify(account),
  });
  setAccessToken(data.access);
  return data.user;
}

export async function getCurrentUser() {
  return apiRequest("/auth/me/", { auth: true });
}

export async function requestPasswordResetOtp(phone) {
  return apiRequest("/auth/password/reset/request/", { method: "POST", body: JSON.stringify({ phone }) });
}

export async function resetPassword(payload) {
  const response = await apiRequest("/auth/password/reset/", { method: "POST", body: JSON.stringify(payload) });
  setAccessToken(null);
  return response;
}

export async function updateCurrentUser(profile) {
  const data = await apiRequest("/auth/me/", {
    method: "PATCH",
    auth: true,
    body: JSON.stringify(profile),
  });
  return data;
}

export async function changePassword(passwords) {
  const data = await apiRequest("/auth/password/", {
    method: "POST",
    auth: true,
    body: JSON.stringify(passwords),
  });
  setAccessToken(null);
  return data;
}

export async function logout() {
  try {
    await apiRequest("/auth/logout/", {
      method: "POST",
      headers: { "X-Requested-With": "XMLHttpRequest" },
    });
  } finally {
    setAccessToken(null);
  }
}
