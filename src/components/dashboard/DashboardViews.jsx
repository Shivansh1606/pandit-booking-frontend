import PropTypes from "prop-types";
import { ArrowUpRight, CalendarDays, ClipboardCheck, FileCheck2, Flame, Inbox, LayoutDashboard, RefreshCw, Settings2, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { BookingPreview, DashboardAction, DashboardStats, ListingReadiness } from "./DashboardPanels";
import "@/styles/booking-workspace.css";
import "@/styles/dashboards.css";

function DashboardHeading({ mode, user, onRefresh }) {
  const pandit = mode === "pandit";
  return <header className="dash-hero"><div><p className="dash-eyebrow">{pandit ? "PANDIT WORKSPACE" : "YOUR PERSONAL SPACE"}</p><h1>{pandit ? "Namaste, " : "Welcome back, "}<span>{user.full_name?.trim().split(/\s+/)[0] || (pandit ? "Pandit Ji" : "friend")}.</span></h1><p>{pandit ? "Your practice, clearly organised. Follow your application, respond to families and manage your working time." : "Make space for your next meaningful moment. Keep your puja requests and decisions together."}</p><div className="dash-hero__actions"><Link className="dash-primary" to={pandit ? "/bookings?role=pandit" : "/services"}>{pandit ? "Open request inbox" : "Find a puja service"}<ArrowUpRight size={17} aria-hidden="true" /></Link><button type="button" className="dash-refresh" onClick={onRefresh}><RefreshCw size={16} aria-hidden="true" />Refresh</button></div></div><div className="dash-hero__symbol" aria-hidden="true">{pandit ? <Flame size={64} strokeWidth={1.2} /> : <Sparkles size={64} strokeWidth={1.2} />}<span>{pandit ? "Guide. Prepare. Serve." : "Tradition. Together."}</span></div></header>;
}
DashboardHeading.propTypes = { mode: PropTypes.string.isRequired, user: PropTypes.object.isRequired, onRefresh: PropTypes.func.isRequired };

const viewProps = { data: PropTypes.object.isRequired, user: PropTypes.object.isRequired, onRefresh: PropTypes.func.isRequired };

export function CustomerDashboardView({ data, user, onRefresh }) {
  return <div className="dashboard dashboard--customer">
    <DashboardHeading mode="customer" user={user} onRefresh={onRefresh} />
    {user.has_pandit_profile && <nav className="dash-mode-switch" aria-label="Workspace switch"><span><LayoutDashboard size={17} />You’re in your customer space.</span><Link to="/pandit/dashboard">Switch to Pandit workspace<ArrowUpRight size={15} /></Link></nav>}
    <DashboardStats items={[
      { label: "Open requests", value: data.counts.open, hint: "Still in progress", icon: CalendarDays },
      { label: "Quotes to review", value: data.counts.quoted, hint: "Your decision comes next", icon: ClipboardCheck },
      { label: "Temporary holds", value: data.counts.held, hint: "Not confirmed ceremonies", icon: ShieldCheck },
    ]} />
    <div className="dash-columns"><div className="dash-stack">
      <BookingPreview title="Your next decisions" description="Unexpired quotes that need your review." bookings={data.attention} mode="customer" emptyTitle="You're all caught up." emptyText="When Pandit Ji sends a quote, it will appear here for your review." />
      <BookingPreview title="Recent requests" description="Your last five requests, including closed ones." bookings={data.recent} mode="customer" emptyTitle="Your next occasion starts here." emptyText="Explore a service and send your first request. A request is not a confirmed ceremony. No payment is collected." />
    </div><aside className="dash-stack" aria-label="Customer shortcuts">
      <section className="dash-panel shadow-sm"><h2>A little help with the next step</h2><div className="dash-actions"><DashboardAction title="Explore Pandit Ji" description="Find reviewed profiles by city, ritual and language." to="/searchPandits" icon={Flame} /><DashboardAction title="My requests" description="Review quotes, holds and your request timeline." to="/bookings" icon={Inbox} /><DashboardAction title="Account & security" description="Update your name, email and password." to="/profile?workspace=customer" icon={Settings2} /></div></section>
      <section className="dash-note"><span><ShieldCheck size={22} /></span><h2>Clear before you commit.</h2><p>Review scope, samagri and itemised charges. A quote is not a reservation, and a temporary hold is not a confirmed ceremony. Payments are not enabled yet.</p></section>
    </aside></div>
  </div>;
}
CustomerDashboardView.propTypes = viewProps;

export function PanditDashboardView({ data, user, onRefresh }) {
  return <div className="dashboard dashboard--pandit">
    <DashboardHeading mode="pandit" user={user} onRefresh={onRefresh} />
    <nav className="dash-mode-switch" aria-label="Workspace switch"><span><Flame size={17} />Professional workspace</span><Link to="/customer/dashboard">Book a puja for your family<ArrowUpRight size={15} /></Link></nav>
    <DashboardStats items={[
      { label: "Requests to answer", value: data.counts.requested, hint: "Awaiting your response", icon: Inbox },
      { label: "Quotes with families", value: data.counts.quoted, hint: "Awaiting their decision", icon: ClipboardCheck },
      { label: "Active service offerings", value: data.setup.active_offerings, hint: `${data.setup.configured_offerings} configured in total`, icon: Flame },
    ]} />
    <div className="dash-columns"><div className="dash-stack">
      <BookingPreview title="Needs your attention" description="Open requests, ordered by their response deadline." bookings={data.attention} mode="pandit" emptyTitle={data.profile.is_public ? "No requests waiting right now." : "Your inbox is ready for the next step."} emptyText={data.profile.is_public ? "Keep your service calendar up to date. New requests will appear here." : "Complete the approval and service setup steps. Pending profiles are not shown to customers."} />
      <section className="dash-panel shadow-sm"><h2>Manage your practice</h2><div className="dash-actions"><DashboardAction title="Service calendar" description="Publish dated working hours and blocked time." to="/pandit/workspace" icon={CalendarDays} /><DashboardAction title="Documents & review" description="Check identity evidence and review notes." to="/profile?section=documents" icon={FileCheck2} /><DashboardAction title="Professional application" description="Review your experience and ritual expertise." to="/register-as-pandit" icon={Flame} /></div></section>
      <BookingPreview title="Recent activity" description="Your last five assigned requests and their latest status." bookings={data.recent} mode="pandit" emptyTitle="Your request history will grow here." emptyText="Your requests and quotes will stay together here, with a clear status and timeline." />
    </div><aside className="dash-stack" aria-label="Listing and onboarding"><ListingReadiness profile={data.profile} setup={data.setup} /><section className="dash-note"><h2>One account, two spaces.</h2><p>You can serve families as a Pandit and still book a puja as a customer. Switching spaces does not change your permissions, approval or account.</p><Link to="/profile">Account & security<ArrowUpRight size={15} /></Link></section></aside></div>
  </div>;
}
PanditDashboardView.propTypes = viewProps;
