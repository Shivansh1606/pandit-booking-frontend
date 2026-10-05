import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import Seo from "@/components/Seo";
import AppPage, { StatePanel } from "@/components/shared/AppPage";
import PanditDetailsCard from "@/components/booking/PanditDetailsCard";
import BookingRequestForm from "@/components/booking/BookingRequestForm";
import { getPanditById } from "@/services/panditService";

export default function BookPandit() {
  const { panditId } = useParams();
  const location = useLocation();
  const [pandit, setPandit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);
  const [pageError, setPageError] = useState("");
  useEffect(() => {
    let active = true;
    setLoading(true); setPageError(""); setPandit(null);
    getPanditById(panditId)
      .then((data) => { if (!data?.id) throw new Error("This Pandit profile could not be found."); if (active) setPandit(data); })
      .catch((error) => { if (active) setPageError(error.message || "Please check your connection and try again."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [panditId, attempt]);
  return <>
    <Seo title="Send a Puja Request | Hawan Karao" description="Send an account-synced service request or direct availability enquiry to a verified Pandit Ji." noIndex />
    <AppPage eyebrow="ACCOUNT-SYNCED BOOKING REQUEST" title="Send your request to Pandit Ji." description="Send booking request and Send availability enquiry both create a shared record in the customer and Pandit inboxes." backTo="/searchPandits" backLabel="Explore Pandit Ji">
      {loading ? <StatePanel loading title="Getting the details ready…" /> : pageError ? <StatePanel title="This profile is unavailable" description={pageError}><div className="flow-actions justify-center"><button className="flow-button" onClick={() => setAttempt((value) => value + 1)}>Try again</button><Link className="flow-button flow-button--secondary" to="/searchPandits">Explore other profiles</Link></div></StatePanel> : <div className="booking-layout"><PanditDetailsCard key={`details-${pandit.id}`} pandit={pandit} /><div><BookingRequestForm key={`request-${pandit.id}`} panditId={String(pandit.id)} pandit={pandit} directDraft={location.state?.directDraft} /><section className="flow-card shadow-sm mt-6"><p className="flow-eyebrow">OPTIONAL · NOT A BOOKING</p><h2>Need a private reminder first?</h2><p className="flow-card-description">Use the separate device-only planner. It never contacts Pandit Ji and never appears in either booking inbox.</p><Link className="flow-button flow-button--secondary mt-4" to={`/plan-puja/${encodeURIComponent(pandit.id)}`}>Open private planner</Link></section></div></div>}
    </AppPage>
  </>;
}
