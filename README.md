# Hawan Karao frontend

React 18, Vite, React Router and Tailwind. Use Node 22.20+ within major 22 and the committed package lock.

```powershell
npm ci
npm run dev
npm run check
```

`check` runs lint with zero warnings, Node utility tests and the production build. Security audit: `npm audit --audit-level=high`.

Development API default: `http://localhost:8000/api/v1`. Production default: same-origin `/api/v1`; configure the reverse proxy to Django. For a separate API domain, set `VITE_API_BASE_URL=https://api.your-domain.example/api/v1` before building and configure backend CORS/cookies. Production builds reject plain-HTTP API URLs. Never put secrets in `VITE_*` values: these are public browser configuration.

Routes include login, signup, `/forgot-password`, profile and Pandit registration. Authentication uses an in-memory access token and an HttpOnly refresh cookie; tokens are not stored in localStorage.

Booking plans are still device-local, not backend reservations. See [workspace setup](../README.md), [release notes](../docs/MILESTONE-1.md), and [UI verification notes](tests/UI-VERIFICATION.md).
# Milestone 2 routes

`/services` shows the reviewed catalogue; `/bookings` is the account-backed request inbox; `/bookings/:id` contains quote history and temporary-hold actions; `/pandit/workspace` manages dated working/blocked windows. Customer/Pandit access is enforced by the API. Old `/booking-confirmation/:id` device-local plans remain separate.

Read [Milestone 2 setup](../docs/MILESTONE-2.md). A hold is not a confirmed booking, and payments are deliberately disabled. The backend needs its new migrations, reviewed services, active offerings and dated windows before requests can be submitted.
