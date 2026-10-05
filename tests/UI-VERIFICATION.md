# Account and booking UI checks

Run the frontend dev server, then open `/tests/ui-flows.html` for synthetic component previews. This is a development-only entry, not an application route or authentication bypass. It is not included in the production build. The fixture has no AuthProvider, account writes, OTP requests or persistent booking writes; document actions are disabled.

Preview customer, pending, verified and rejected profiles, account settings, documents, registration, planner and receipt states. Check 320, 390, 768 and 1440 pixel widths. Test weekly availability, password visibility on the actual login/signup pages, and native date/time fields in the synthetic planner. The planner should display a summary and a non-confirmed receipt; past dates must fail validation.

Public routes to check: `/login`, `/signup`, `/register-as-pandit`, `/book-pandit/:panditId` (an existing public profile), `/plan-puja/:panditId`, and `/saved-plan/:planId` (missing-plan state). Legacy `/booking-confirmation/:bookingId` remains a private-plan receipt alias. `/profile` must redirect unauthenticated visitors to login. Live authenticated saves, password changes, OTP delivery and document uploads require a dedicated test account and were not exercised with real user data.

Automated utility checks:

```powershell
node --test tests/services-directory.test.mjs tests/account-booking.test.mjs
```

Legacy personal-plan storage is still local to the device. Its UI and exported files intentionally describe saved plans, not confirmed reservations. Calendar exports are tentative reminders using India Standard Time, converted to UTC. Milestone 2 adds a separate account-backed request/quote/hold workflow under `/bookings`.

## Milestone 1 recovery checks — 28 August 2026

The new `/forgot-password` page was inspected at 320, 390 and 1440 pixel widths. No horizontal overflow was detected. Login → Forgot password → Back to login navigation was verified. The initial request button is disabled without a mobile number, and input labels are exposed to assistive technology.

The verification did not send real SMS, submit a customer password reset, or mutate a live account. OTP issuance, lockout, recovery and session revocation were tested against isolated backend databases with synthetic data. Provider delivery and a full staging browser flow still need approved test credentials/accounts.
## Milestone 2 booking checks — 28 August 2026

- Synthetic, disabled-action previews at `/tests/ui-flows.html`: requested, quoted, held, expired and Pandit quote-composer states.
- 390px hold layout: no horizontal overflow. 320px quote composer: no horizontal overflow.
- Expired state has no quote-acceptance action. Quotes show scope, INR line items, terms and explicit not-confirmed language.
- New real `/bookings` route and Bookings mobile navigation inspected without logging in or submitting real data.
- API actions, authorisation and simultaneous reservations are covered separately by isolated PostgreSQL tests. Authenticated full browser-to-backend staging acceptance remains required after migrations/catalogue setup.
