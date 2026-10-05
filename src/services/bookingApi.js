import { apiRequest } from "./apiClient";

export function sendBookingCommand(path, data, key) {
  return apiRequest(path, {
    auth: true, method: "POST", headers: { "Idempotency-Key": key }, body: JSON.stringify(data),
  });
}
