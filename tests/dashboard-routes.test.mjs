import test from "node:test";
import assert from "node:assert/strict";
import { bookingDetailPath, dashboardPath, isPanditWorkspace, loginDestination } from "../src/components/dashboard/dashboardRoutes.js";

const customer = { has_pandit_profile: false, role: "customer" };
const pandit = { has_pandit_profile: true, pandit_status: "pending" };

test("default login destinations are profile-based, including pending Pandits", () => {
  assert.equal(dashboardPath(customer), "/customer/dashboard");
  assert.equal(dashboardPath(pandit), "/pandit/dashboard");
  assert.equal(dashboardPath({ role: "pandit" }), "/customer/dashboard");
  assert.equal(loginDestination(pandit), "/pandit/dashboard");
});

test("safe login deep links survive but external and malformed redirects do not", () => {
  assert.equal(loginDestination(pandit, "/bookings/abc?role=pandit"), "/bookings/abc?role=pandit");
  for (const value of ["https://example.invalid", "//example.invalid", "/\\example.invalid", "/\r\nexample.invalid", "javascript:alert(1)", "", null]) {
    assert.equal(loginDestination(customer, value), "/customer/dashboard");
  }
});

test("professional navigation follows workspace routes without granting access", () => {
  for (const path of ["/pandit/dashboard", "/pandit/workspace", "/register-as-pandit", "/profile"]) {
    assert.equal(isPanditWorkspace(pandit, path), true);
    assert.equal(isPanditWorkspace(customer, path), false);
  }
  assert.equal(isPanditWorkspace(pandit, "/bookings/abc", "?role=pandit"), true);
  assert.equal(isPanditWorkspace(customer, "/bookings/abc", "?role=pandit"), false);
  assert.equal(isPanditWorkspace(pandit, "/customer/dashboard"), false);
  assert.equal(isPanditWorkspace(pandit, "/bookings"), false);
  assert.equal(isPanditWorkspace(pandit, "/profile", "?workspace=customer&section=settings"), false);
});

test("request links retain the selected workspace and encode the identifier", () => {
  assert.equal(bookingDetailPath("abc", "pandit"), "/bookings/abc?role=pandit");
  assert.equal(bookingDetailPath("abc", "customer"), "/bookings/abc");
  assert.equal(bookingDetailPath("a/b?", "customer"), "/bookings/a%2Fb%3F");
});
