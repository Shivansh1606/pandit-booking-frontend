import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Seo from "@/components/Seo";
import AppPage, { Feedback, StatePanel } from "@/components/shared/AppPage";
import BookingForm from "@/components/booking/BookingForm";
import PanditDetailsCard from "@/components/booking/PanditDetailsCard";
import { createLocalPlan } from "@/services/localPlanService";
import { getPanditById } from "@/services/panditService";

export default function PlanPuja() {
  const { panditId } = useParams();
  const [pandit, setPandit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    setLoading(true); setError("");
    getPanditById(panditId)
      .then((profile) => { if (active) setPandit(profile); })
      .catch((failure) => { if (active) setError(failure.message || "This profile is unavailable."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [panditId]);

  async function save(plan) {
    if (busy) return;
    setBusy(true); setSaveError("");
    try {
      const saved = await createLocalPlan({ ...plan, pandit_id: pandit.id, pandit_snapshot: { name: pandit.name, location: pandit.location } });
      navigate(`/saved-plan/${encodeURIComponent(saved.id)}`, { replace: true });
    } catch {
      setSaveError("This device could not save your private plan. Check browser storage and try again.");
    } finally { setBusy(false); }
  }

  return <><Seo title="Private Puja Planner | Hawan Karao" description="Save a private device-only puja reminder. This does not contact Pandit Ji or create a booking request." noIndex /><AppPage eyebrow="PRIVATE PLANNING TOOL" title="Plan first—request separately." description="This optional reminder stays on this device. It is not part of your customer or Pandit booking inbox." backTo={`/book-pandit/${encodeURIComponent(panditId)}`} backLabel="Back to actual request">
    <Feedback title="This page cannot create a booking">Saving here does not notify Pandit Ji, reserve time, sync to an account or appear under My Bookings.</Feedback>
    {loading ? <StatePanel loading title="Opening the private planner…" /> : error || !pandit ? <StatePanel title="Planner unavailable" description={error}><Link className="flow-button" to="/searchPandits">Explore Pandit Ji</Link></StatePanel> : <div className="booking-layout"><PanditDetailsCard pandit={pandit} /><BookingForm pandit={pandit} onSave={save} busy={busy} error={saveError} /></div>}
  </AppPage></>;
}
