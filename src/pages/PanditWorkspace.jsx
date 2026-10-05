import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import AppPage, { Feedback, StatePanel } from "@/components/shared/AppPage";
import BookingAccess from "@/components/booking/BookingAccess";
import { useBookingResource } from "@/components/booking/useBookingResource";
import { formatBookingTime, indiaInputToISO } from "@/components/booking/transactionUtils";
import { apiRequest } from "@/services/apiClient";
import "@/styles/booking-workspace.css";

function WorkspaceContent() {
  const resource = useBookingResource("/schedule/");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const [removeId, setRemoveId] = useState("");
  async function mutate(path, options) {
    if (pending.current) return;
    pending.current = true; setBusy(true); setError("");
    try { await apiRequest(path, { auth: true, ...options }); setRemoveId(""); resource.refresh(); }
    catch (failure) { setError(failure.message || "Calendar could not be updated. Refresh before retrying."); }
    finally { pending.current = false; setBusy(false); }
  }
  function addWindow(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      mutate("/schedule/", { method: "POST", body: JSON.stringify({ starts_at: indiaInputToISO(form.get("starts_at")), ends_at: indiaInputToISO(form.get("ends_at")), is_blocked: form.get("kind") === "blocked" }) });
    } catch (failure) { setError(failure.message); }
  }
  if (resource.loading) return <StatePanel loading title="Opening your service calendar…" />;
  if (resource.error) return <StatePanel title="Calendar unavailable" description="A Pandit profile is required. If you already have one, check your connection and try again."><p className="flow-form-hint">{resource.error}</p><div className="flow-actions"><button className="flow-button" onClick={resource.refresh}>Try again</button><Link className="flow-button flow-button--secondary" to="/register-as-pandit">Pandit registration</Link></div></StatePanel>;
  return <div className="booking-detail-stack"><div className="flow-actions"><Link className="flow-button" to="/bookings?role=pandit">Open request inbox</Link><button className="flow-button flow-button--secondary" disabled={busy} onClick={resource.refresh}>Refresh calendar</button></div>
    <Feedback title="Publish only the time you can genuinely offer.">A working window must cover the ceremony and its travel/preparation buffers. Blocks override working windows. Accepted holds cannot be silently removed by changing your calendar.</Feedback>
    {error && <Feedback type="error" title="Calendar update needs attention">{error}</Feedback>}
    <section className="flow-card shadow-sm"><h2>Your service offerings</h2><p className="flow-card-description">The team activates each service after reviewing scope and service areas. Profile identity approval alone does not activate an offering.</p><ul className="booking-checklist">{resource.data.offerings.map((offering) => <li key={offering.id}><strong>{offering.service.name}</strong> · {offering.is_active ? "Activated offering" : "Not active"} · {offering.city}<br />{offering.pincodes.join(", ")}</li>)}</ul>{!resource.data.offerings.length && <p className="flow-form-hint mt-4">No offerings have been configured yet. Ask the team to review and activate your services.</p>}</section>
    <section className="flow-card shadow-sm"><h2>Add a dated calendar window</h2><p className="flow-card-description">Times are in IST. Each entry can cover up to seven days; no weekly schedule is inferred from your profile.</p><form className="flow-form" onSubmit={addWindow}><fieldset disabled={busy} className="space-y-5"><label className="flow-field">Window type<select name="kind"><option value="working">Available to work</option><option value="blocked">Unavailable / blocked</option></select></label><div className="flow-field-grid"><label className="flow-field">Starts (IST)<input type="datetime-local" name="starts_at" required /></label><label className="flow-field">Ends (IST)<input type="datetime-local" name="ends_at" required /></label></div></fieldset><button className="flow-button" type="submit" disabled={busy}>{busy ? "Saving…" : "Save calendar window"}</button></form></section>
    <section className="flow-card shadow-sm"><h2>Upcoming windows</h2>{!resource.data.windows.length && <p className="flow-card-description">No dated windows yet. Publish your working times to receive requests.</p>}<ul className="booking-timeline">{resource.data.windows.map((window) => <li key={window.id}><span className="booking-status">{window.is_blocked ? "Blocked" : "Working window"}</span><p className="mt-2">{formatBookingTime(window.starts_at)} – {formatBookingTime(window.ends_at)}</p>{removeId === window.id ? <div className="flow-actions"><button className="flow-button flow-button--secondary" disabled={busy} onClick={() => mutate(`/schedule/${window.id}/`, { method: "DELETE" })}>Confirm removal</button><button className="flow-back" disabled={busy} onClick={() => setRemoveId("")}>Keep window</button></div> : <button className="flow-back mt-2" disabled={busy} onClick={() => setRemoveId(window.id)}>Remove…</button>}</li>)}</ul></section>
  </div>;
}

export default function PanditWorkspace() {
  return <><Seo title="Pandit Service Calendar | Hawan Karao" description="Manage your approved service offerings and dated working or blocked calendar windows." noIndex /><AppPage eyebrow="YOUR SERVICES. YOUR SCHEDULE." title="Make room for meaningful work." description="Manage dated working hours, protected holds and incoming puja requests." backTo="/pandit/dashboard" backLabel="Pandit dashboard"><BookingAccess><WorkspaceContent /></BookingAccess></AppPage></>;
}
