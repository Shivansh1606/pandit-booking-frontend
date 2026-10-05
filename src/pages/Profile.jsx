import { useEffect, useState } from "react";
import { FileCheck2, LayoutDashboard, LogOut, UserRound } from "lucide-react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { dashboardPath } from "@/components/dashboard/dashboardRoutes";
import Seo from "@/components/Seo";
import AppPage, { Feedback, StatePanel } from "@/components/shared/AppPage";
import { getInitials } from "@/components/shared/formUtils";
import ProfileOverview from "@/components/profile/ProfileOverview";
import ProfileSettings from "@/components/profile/ProfileSettings";
import ProfileDocuments from "@/components/profile/ProfileDocuments";
import { useAuth } from "@/context/useAuth";
import { getMyPanditDocuments, getMyPanditProfile } from "@/services/panditService";

export default function Profile() {
  const { user, isAuthLoading, updateProfile, changePassword, logout } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeSection = ["overview", "settings", "documents"].includes(searchParams.get("section")) ? searchParams.get("section") : "overview";
  const setActiveSection = (section) => setSearchParams((previous) => {
    const next = new URLSearchParams(previous);
    if (section === "overview") next.delete("section");
    else next.set("section", section);
    return next;
  });
  const [profile, setProfile] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [notice, setNotice] = useState({ type: "", message: "" });
  const [busy, setBusy] = useState("");
  const navigate = useNavigate();
  const hasPanditProfile = Boolean(user?.has_pandit_profile);
  const accountId = user?.id;
  const panditStatus = user?.pandit_status;

  useEffect(() => {
    let active = true;
    setLoadError("");
    if (!accountId || !hasPanditProfile) {
      setProfile(null); setDocuments([]); setLoading(false);
      return;
    }
    setLoading(true);
    Promise.all([getMyPanditProfile(), getMyPanditDocuments()])
      .then(([nextProfile, nextDocuments]) => { if (active) { setProfile(nextProfile); setDocuments(nextDocuments); } })
      .catch((error) => { if (active) setLoadError(error.message || "Your professional details could not be loaded."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [accountId, hasPanditProfile, panditStatus, attempt]);

  const refreshDocuments = async () => {
    const [nextProfile, nextDocuments] = await Promise.all([getMyPanditProfile(), getMyPanditDocuments()]);
    setProfile(nextProfile); setDocuments(nextDocuments);
  };
  const showNotice = (next) => { setNotice(next); window.scrollTo({ top: 0, behavior: "auto" }); };
  const saveAccount = async (event) => {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    setBusy("account");
    try {
      const response = await updateProfile({ full_name: String(form.get("fullName")).trim(), email: String(form.get("email") || "").trim() || null });
      showNotice({ type: "success", message: response.message || "Your account details have been updated." });
    } catch (error) { showNotice({ type: "error", message: error.message || "Your changes could not be saved." }); }
    finally { setBusy(""); }
  };
  const savePassword = async (event) => {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    if (form.get("newPassword") !== form.get("confirmPassword")) { showNotice({ type: "error", message: "Your new passwords do not match." }); return; }
    setBusy("password");
    try {
      await changePassword({ current_password: form.get("currentPassword"), new_password: form.get("newPassword"), new_password_confirm: form.get("confirmPassword") });
      navigate("/login", { replace: true });
    } catch (error) { showNotice({ type: "error", message: error.message || "Your password could not be changed." }); }
    finally { setBusy(""); }
  };
  const signOut = async () => {
    setBusy("logout");
    try { await logout(); navigate("/login", { replace: true }); }
    catch (error) { showNotice({ type: "error", message: error.message || "Unable to sign out. Please try again." }); }
    finally { setBusy(""); }
  };
  const tabs = [{ id: "overview", label: "Overview", icon: LayoutDashboard }, { id: "settings", label: "Settings", icon: UserRound }, ...(profile ? [{ id: "documents", label: "Documents", icon: FileCheck2 }] : [])];
  if (!isAuthLoading && !user) return <Navigate to="/login" replace />;
  return (
    <>
      <Seo title="My Profile | Hawan Karao" description="Manage account information, professional details and verification documents." noIndex />
      <AppPage backTo={user ? (searchParams.get("workspace") === "customer" ? "/customer/dashboard" : dashboardPath(user)) : "/login"} backLabel="My dashboard">
        {isAuthLoading || loading ? <><header className="flow-heading"><h1>Your account</h1></header><StatePanel loading title="Getting your profile ready…" /></> : <>
          <header className="profile-header flow-card">
            <span className="flow-avatar" aria-hidden="true">{getInitials(user.full_name)}</span>
            <div><p className="flow-eyebrow">YOUR HAWAN KARAO SPACE</p><h1>{user.full_name}</h1><p>{hasPanditProfile ? "Account & professional profile" : "Your account, thoughtfully organised"}</p></div>
            <Link className="flow-button flow-button--secondary" to="/searchPandits">Explore services</Link>
          </header>
          <div className="flow-actions mb-6"><Link className="flow-button" to="/bookings">My booking requests</Link>{hasPanditProfile && <><Link className="flow-button flow-button--secondary" to="/bookings?role=pandit">Pandit request inbox</Link><Link className="flow-button flow-button--secondary" to="/pandit/workspace">Service calendar</Link></>}</div>
          {notice.message && <Feedback type={notice.type} title={notice.type === "error" ? "Please check" : "Account updated"}>{notice.message}</Feedback>}
          {loadError && <Feedback type="error" title="Professional details unavailable">{loadError}<button className="flow-button flow-button--secondary mt-3" type="button" onClick={() => setAttempt((value) => value + 1)}>Try again</button></Feedback>}
          <nav className="profile-tabs" aria-label="Profile sections">{tabs.map(({ id, label, icon: Icon }) => <button type="button" key={id} aria-pressed={activeSection === id} aria-controls="profile-section-content" onClick={() => { setActiveSection(id); setNotice({ type: "", message: "" }); }}><Icon size={18} aria-hidden="true" />{label}</button>)}</nav>
          <div id="profile-section-content">
            {activeSection === "settings" ? <ProfileSettings user={user} onAccountSubmit={saveAccount} onPasswordSubmit={savePassword} busy={busy} /> : activeSection === "documents" && profile ? <ProfileDocuments documents={documents} onDocumentsChanged={refreshDocuments} setNotice={showNotice} /> : loadError && !profile ? <StatePanel title="Your professional profile is unavailable" description="You are still signed in. Retry loading your professional details, or use Settings to manage your account." /> : <ProfileOverview user={user} profile={profile} documents={documents} onEdit={() => setActiveSection("settings")} />}
          </div>
          <footer className="profile-footer"><p>Keep your account details private on shared devices.</p><button type="button" disabled={Boolean(busy)} className="profile-signout" onClick={signOut}><LogOut size={17} aria-hidden="true" />{busy === "logout" ? "Signing out…" : "Sign out"}</button></footer>
        </>}
      </AppPage>
    </>
  );
}
