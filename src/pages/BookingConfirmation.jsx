import { useEffect, useState } from "react";
import { BookmarkCheck, CalendarDays, Download } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Seo from "@/components/Seo";
import AppPage, { Feedback, StatePanel } from "@/components/shared/AppPage";
import { downloadBlob } from "@/components/shared/formUtils";
import PlanReceipt from "@/components/booking/PlanReceipt";
import { createPlanCalendar, createPlanSummary, normaliseTime } from "@/components/booking/bookingUtils";
import { getLocalPlanById } from "@/services/localPlanService";
import { getPanditById } from "@/services/panditService";

export default function BookingConfirmation() {
  const params = useParams();
  const planId = params.planId || params.bookingId;
  const [plan, setPlan] = useState(null);
  const [pandit, setPandit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloadError, setDownloadError] = useState("");
  useEffect(() => {
    let active = true;
    setLoading(true); setError(""); setPlan(null); setPandit(null);
    async function loadPlan() {
      try {
        const saved = await getLocalPlanById(planId);
        if (!saved) throw new Error("This plan is not available on this device. It may have been saved in another browser or removed when browser data was cleared.");
        const profile = await getPanditById(saved.pandit_id).catch(() => saved.pandit_snapshot || null);
        if (active) { setPlan(saved); setPandit(profile); }
      } catch (loadError) { if (active) setError(loadError.message || "This saved plan could not be loaded."); }
      finally { if (active) setLoading(false); }
    }
    loadPlan();
    return () => { active = false; };
  }, [planId]);
  const exportPlan = (calendar = false) => {
    setDownloadError("");
    try {
      const content = calendar ? createPlanCalendar(plan, pandit) : createPlanSummary(plan, pandit);
      const filename = `hawan-karao-plan-${String(plan.id).replace(/[^a-z0-9-]/gi, "")}.${calendar ? "ics" : "txt"}`;
      downloadBlob(new Blob([content], { type: calendar ? "text/calendar;charset=utf-8" : "text/plain;charset=utf-8" }), filename);
    } catch (exportError) { setDownloadError(exportError.message || "The file could not be downloaded on this device."); }
  };
  return <>
    <Seo title="Your Saved Puja Plan | Hawan Karao" description="View your personal puja plan and download a reminder. This is not a confirmed booking." noIndex />
    <AppPage backTo="/searchPandits" backLabel="Explore services">
      <div className="confirmation-container">
        {loading ? <><header className="flow-heading"><h1>Your saved puja plan</h1></header><StatePanel loading title="Opening your plan…" /></> : error ? <><header className="flow-heading"><h1>Plan unavailable</h1></header><StatePanel title="We could not find this plan" description={error}><Link to="/searchPandits" className="flow-button">Explore Pandit Ji</Link></StatePanel></> : <>
          <header className="confirmation-heading"><span className="flow-icon"><BookmarkCheck size={29} aria-hidden="true" /></span><p className="flow-eyebrow">A MEANINGFUL FIRST STEP</p><h1>Your puja plan is saved.</h1><p>A little preparation brings peace of mind.</p></header>
          <Feedback title="Saved on this device · awaiting your next step">This is a personal plan, not a confirmed booking. No request has been sent to Pandit Ji and no payment has been collected.</Feedback>
          <PlanReceipt plan={plan} pandit={pandit} />
          <section className="flow-card mt-5"><h2>Before your puja</h2><ol className="mt-4 space-y-3 text-sm text-stone-600"><li>1. Confirm Pandit Ji’s availability and the right muhurat.</li><li>2. Agree on the venue, samagri and any service charges.</li><li>3. Keep a copy of your plan for your own reference.</li></ol><p className="flow-form-hint mt-4">This plan is not synced to your account. Clearing browser data will remove it.</p></section>
          {downloadError && <div className="mt-5"><Feedback type="error" title="Download unavailable">{downloadError}</Feedback></div>}
          <div className="confirmation-actions"><button className="flow-button" onClick={() => exportPlan()}><Download size={17} aria-hidden="true" />Download plan</button><button className="flow-button flow-button--secondary" onClick={() => exportPlan(true)}><CalendarDays size={17} aria-hidden="true" />Calendar reminder</button></div>
          <p className="flow-form-hint text-center mt-3">The calendar file is a tentative reminder, not a reservation.</p>
          <div className="flow-actions justify-center"><Link className="flow-button" to={`/book-pandit/${encodeURIComponent(plan.pandit_id)}`} state={{ directDraft: { service_name: plan.pooja_type, starts_at: `${plan.date}T${normaliseTime(plan.time) || ""}` } }}>Send an actual request to Pandit Ji</Link><Link className="flow-back" to={`/plan-puja/${encodeURIComponent(plan.pandit_id)}`}>Create another private plan</Link></div>
        </>}
      </div>
    </AppPage>
  </>;
}
