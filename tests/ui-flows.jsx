/* eslint-disable react-refresh/only-export-components */
// Development-only component previews. No AuthProvider, real session or API submissions.
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import AppPage from "@/components/shared/AppPage";
import ProfileOverview from "@/components/profile/ProfileOverview";
import ProfileSettings from "@/components/profile/ProfileSettings";
import ProfileDocuments from "@/components/profile/ProfileDocuments";
import RegistrationForm from "@/components/registration/RegistrationForm";
import RegistrationPreview from "@/components/registration/RegistrationPreview";
import BookingForm from "@/components/booking/BookingForm";
import { BookingReadinessState, DirectRequestFields } from "@/components/booking/BookingRequestForm";
import PlanReceipt from "@/components/booking/PlanReceipt";
import { RequestDetail } from "@/pages/BookingDetail";
import { CustomerDashboardView, PanditDashboardView } from "@/components/dashboard/DashboardViews";
import "@/index.css";
import "@/styles/home-app.css";

const exampleUser = { full_name: "Example Pandit", phone: "+91 00000 00000", email: "example@example.invalid" };
const exampleProfile = { experience: 6, location: "Example City", contact_phone: exampleUser.phone, contact_email: exampleUser.email, verification_status: "pending", description: "Synthetic profile for layout testing only. Experienced in guiding families through traditional puja ceremonies.", languages: ["Hindi", "Sanskrit"], pooja_types: ["Hawan", "Griha Pravesh"], availability: ["Saturday", "Sunday"] };
const documents = [{ id: "fixture-only", document_type: "identity", document_type_display: "Identity proof", original_name: "example-masked-identity-proof-for-layout-testing.pdf", file_size: 123456, verification_status: "pending" }];
const stopSubmit = (event) => event.preventDefault();
const fixtureNow = new Date();
const fixtureStart = new Date(fixtureNow.getTime() + 5 * 86400000).toISOString();
const fixtureBooking = {
  id: "synthetic-booking-only", customer_name: "Example Customer", pandit_name: "Example Pandit", viewer_role: "customer",
  service_snapshot: { name: "Example Hawan", duration_minutes: 90 }, city: "Example City", pincode: "201301", language: "Hindi",
  starts_at: fixtureStart, created_at: fixtureNow.toISOString(), server_time: fixtureNow.toISOString(),
  expires_at: new Date(fixtureNow.getTime() + 600000).toISOString(), version: 2,
  preparation_notes: "Synthetic note: please explain the ritual and discuss who supplies samagri.",
  quotes: [{ id: "synthetic-quote", version: 1, starts_at: fixtureStart, ends_at: new Date(new Date(fixtureStart).getTime() + 5400000).toISOString(), buffer_minutes: 30, scope: "Synthetic quote: ritual guidance and agreed samagri. Layout testing only.", terms: "Synthetic pre-payment terms. No payment and no confirmed ceremony.", total: "2000.75", line_items: [{ label: "Example Pandit service", amount: "1500.25" }, { label: "Example samagri", amount: "500.50" }], valid_until: new Date(fixtureNow.getTime() + 3600000).toISOString() }],
  events: [{ id: "fixture-event", status: "requested", created_at: fixtureNow.toISOString(), message: "Synthetic booking request received. No real booking exists." }],
};

const dashboardData = {
  counts: { total: 4, open: 3, requested: 1, quoted: 1, held: 1, closed: 1 },
  attention: [{ ...fixtureBooking, status: "quoted" }],
  recent: [{ ...fixtureBooking, status: "quoted" }],
  profile: { id: "synthetic-profile", identity_verified: true, profile_status: "pending", is_public: false, review_note: "", reasons: [{ code: "profile_pending", message: "Your professional profile is awaiting approval. Identity approval alone does not publish your profile." }] },
  setup: { configured_offerings: 0, active_offerings: 0, working_windows: 0 },
};

function Fixtures() {
  const [view, setView] = useState("pending");
  const [form, setForm] = useState({ ...exampleProfile, name: exampleUser.full_name, email: exampleUser.email, phone: exampleUser.phone });
  const [languages, setLanguages] = useState("Hindi, Sanskrit");
  const [pujas, setPujas] = useState("Hawan, Griha Pravesh");
  const [identity, setIdentity] = useState("masked_aadhaar");
  const [file, setFile] = useState(null);
  const [saved, setSaved] = useState(null);
  const change = (key, value) => setForm((previous) => ({ ...previous, [key]: value }));
  const profile = view === "customer" ? null : { ...exampleProfile, verification_status: view, review_note: view === "rejected" ? "Example review note: please provide a clearer masked identity document." : "" };
  return <AppPage eyebrow="DEVELOPMENT-ONLY UI PREVIEW" title="Synthetic account fixtures">
    <p className="flow-feedback">No real account, OTP, storage or document upload. Not an authentication bypass. Document actions are disabled.</p>
    <label className="flow-field flow-form mb-6">Preview state<select value={view} onChange={(event) => setView(event.target.value)}>
      {["pending", "verified", "rejected", "customer", "settings", "documents", "registration", "planner", "receipt", "booking-requested", "booking-quoted", "booking-held", "booking-expired", "pandit-quote", "direct-enquiry", "request-no-offering", "request-no-calendar", "dashboard-customer", "dashboard-pending", "dashboard-verified"].map((item) => <option key={item}>{item}</option>)}
    </select></label>
    {view === "direct-enquiry" ? <DirectRequestFields pandit={{ ...exampleProfile, id: "synthetic-profile", name: exampleUser.full_name }} /> :
      view === "request-no-offering" ? <BookingReadinessState reason="offering" /> :
      view === "request-no-calendar" ? <BookingReadinessState reason="calendar" /> :
      view === "dashboard-customer" ? <CustomerDashboardView user={{ ...exampleUser, full_name: "Example Customer", has_pandit_profile: false }} data={dashboardData} onRefresh={() => {}} /> :
      view === "dashboard-pending" ? <PanditDashboardView user={{ ...exampleUser, has_pandit_profile: true }} data={{ ...dashboardData, counts: { total: 0, open: 0, requested: 0, quoted: 0, held: 0, closed: 0 }, attention: [], recent: [] }} onRefresh={() => {}} /> :
      view === "dashboard-verified" ? <PanditDashboardView user={{ ...exampleUser, has_pandit_profile: true }} data={{ ...dashboardData, attention: [{ ...fixtureBooking, status: "requested" }], profile: { ...dashboardData.profile, profile_status: "verified", is_public: true, reasons: [] }, setup: { configured_offerings: 3, active_offerings: 2, working_windows: 4 } }} onRefresh={() => {}} /> :
      view.startsWith("booking-") || view === "pandit-quote" ? <fieldset disabled><RequestDetail key={view} booking={{ ...fixtureBooking, request_source: view === "pandit-quote" ? "direct_enquiry" : "reviewed_offering", status: view === "pandit-quote" ? "requested" : view.replace("booking-", ""), viewer_role: view === "pandit-quote" ? "pandit" : "customer", quotes: ["booking-requested", "pandit-quote"].includes(view) ? [] : fixtureBooking.quotes }} onChange={() => {}} onRefresh={() => {}} /></fieldset> :
      view === "settings" ? <ProfileSettings user={exampleUser} onAccountSubmit={stopSubmit} onPasswordSubmit={stopSubmit} busy="" /> :
      view === "documents" ? <fieldset disabled><ProfileDocuments documents={documents} onDocumentsChanged={() => {}} setNotice={() => {}} /></fieldset> :
      view === "registration" ? <div className="registration-layout"><section className="flow-card"><h2 className="mb-5">Tell us about your practice</h2><RegistrationForm formData={form} handleSubmit={stopSubmit} handleChange={change} rawLanguages={languages} setRawLanguages={setLanguages} rawPoojaTypes={pujas} setRawPoojaTypes={setPujas} updateListField={(key, value) => change(key, value.split(",").map((item) => item.trim()).filter(Boolean))} handleAvailabilityToggle={(day) => change("availability", form.availability.includes(day) ? form.availability.filter((item) => item !== day) : [...form.availability, day])} identityKind={identity} setIdentityKind={setIdentity} hasIdentityDocument identityFile={file} setIdentityFile={setFile} setCertificateFile={() => {}} isSubmitting={false} /></section><RegistrationPreview formData={form} /></div> :
      view === "planner" ? <><BookingForm pandit={{ ...exampleProfile, name: exampleUser.full_name }} onSave={(value) => setSaved({ ...value, id: "synthetic-plan" })} busy={false} error="" />{saved && <div className="mt-6"><PlanReceipt plan={saved} pandit={{ name: exampleUser.full_name, location: exampleProfile.location }} /></div>}</> :
      view === "receipt" ? <PlanReceipt plan={{ id: "synthetic-plan", pooja_type: "Hawan", date: "2027-02-04", time: "09:00" }} pandit={{ name: exampleUser.full_name, location: exampleProfile.location }} /> :
      <ProfileOverview user={exampleUser} profile={profile} documents={documents} onEdit={() => setView("settings")} />}
  </AppPage>;
}

if (import.meta.env.DEV) createRoot(document.getElementById("root")).render(<MemoryRouter><Fixtures /></MemoryRouter>);
