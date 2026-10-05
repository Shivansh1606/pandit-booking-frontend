const CURRENT_PLANS_KEY = "hawan-karao-private-plans";
const LEGACY_PLANS_KEY = "hawan-karao-bookings";

function parsePlans(value) {
  try {
    const parsed = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed.filter((plan) => plan && typeof plan === "object") : [];
  } catch {
    return [];
  }
}

function readLocalPlans() {
  const current = parsePlans(window.localStorage.getItem(CURRENT_PLANS_KEY));
  const legacy = parsePlans(window.localStorage.getItem(LEGACY_PLANS_KEY));
  return [...new Map([...current, ...legacy].map((plan) => [String(plan.id), plan])).values()];
}

function createId() {
  return window.crypto?.randomUUID ? `plan-${window.crypto.randomUUID()}` : `plan-${Date.now()}`;
}

export async function createLocalPlan(plan) {
  const plans = readLocalPlans();
  const saved = { ...plan, id: createId(), record_type: "private_local_plan", created_at: new Date().toISOString() };
  window.localStorage.setItem(CURRENT_PLANS_KEY, JSON.stringify([...plans, saved]));
  return saved;
}

export async function getLocalPlanById(planId) {
  return readLocalPlans().find((plan) => String(plan.id) === String(planId)) || null;
}
