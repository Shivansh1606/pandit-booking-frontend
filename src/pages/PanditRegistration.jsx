//frontend/src/pages/PanditRegistration.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Seo from "@/components/Seo";
import MobileOtpSignupForm from "@/components/auth/MobileOtpSignupForm";
import AuthPageShell from "@/components/auth/AuthPageShell";
import AppPage, { Feedback, StatePanel } from "@/components/shared/AppPage";
import { validateUploadFile } from "@/components/shared/formUtils";
import RegistrationForm from "@/components/registration/RegistrationForm";
import RegistrationPreview from "@/components/registration/RegistrationPreview";
import { useAuth } from "@/context/useAuth";
import { ApiError } from "@/services/apiClient";
import { getMyPanditDocuments, getMyPanditProfile, registerPandit, uploadPanditDocument } from "@/services/panditService";



const emptyForm = {
  name: "",
  email: "",
  phone: "",
  experience: "",
  description: "",
  availability: [],
  languages: [],
  pooja_types: [],
  location: "",
};

const registrationStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Register as Pandit Ji on Hawan Karao",
  description:
    "Create a Pandit profile with your experience, languages, availability and puja specialisations.",
};

export default function PanditRegistration() {
  const [formData, setFormData] = useState(emptyForm);
  const [rawLanguages, setRawLanguages] = useState("");
  const [rawPoojaTypes, setRawPoojaTypes] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingExisting, setLoadingExisting] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [identityKind, setIdentityKind] = useState("masked_aadhaar");
  const [identityFile, setIdentityFile] = useState(null);
  const [certificateFile, setCertificateFile] = useState(null);
  const [hasIdentityDocument, setHasIdentityDocument] = useState(false);
  const { user, isAuthLoading, refreshUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (status.message) window.scrollTo({ top: 0, behavior: "auto" });
  }, [status]);

  useEffect(() => {
    if (!user) return;
    let active = true;
    setLoadingExisting(true); setLoadError("");
    setFormData((current) => ({ ...current, name: user.full_name, email: user.email || "", phone: user.phone || "" }));
    const existingProfile = getMyPanditProfile().catch((error) => {
      if (error instanceof ApiError && error.status === 404) return null;
      throw error;
    });
    const existingDocuments = getMyPanditDocuments().catch((error) => {
      if (error instanceof ApiError && error.status === 404) return [];
      throw error;
    });
    Promise.all([existingProfile, existingDocuments]).then(([profile, documents]) => {
      if (!active) return;
      setHasIdentityDocument(documents.some((document) => document.document_type === "identity"));
      if (profile) {
        setFormData({ name: profile.full_name || user.full_name, email: profile.contact_email || profile.account_email || "", phone: profile.contact_phone || profile.account_phone || user.phone, experience: String(profile.experience), description: profile.description || "", availability: profile.availability || [], languages: profile.languages || [], pooja_types: profile.pooja_types || [], location: profile.location || "" });
        setRawLanguages((profile.languages || []).join(", "));
        setRawPoojaTypes((profile.pooja_types || []).join(", "));
      }
    }).catch((error) => { if (active) setLoadError(error.message || "Existing application details could not be loaded."); })
      .finally(() => { if (active) setLoadingExisting(false); });
    return () => { active = false; };
  }, [user, loadAttempt]);

  const handleChange = (key, value) => {
    setFormData((current) => ({ ...current, [key]: value }));
  };

  const handleAvailabilityToggle = (day) => {
    setFormData((current) => ({
      ...current,
      availability: current.availability.includes(day)
        ? current.availability.filter((item) => item !== day)
        : [...current.availability, day],
    }));
  };

  const updateListField = (key, value) => {
    handleChange(
      key,
      value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.availability.length) {
      setStatus({ type: "error", message: "Please select at least one available day." });
      return;
    }

    if (!formData.languages.length || !formData.pooja_types.length) {
      setStatus({ type: "error", message: "Please add at least one language and one puja specialisation." });
      return;
    }

    if (!hasIdentityDocument && !identityFile) {
      setStatus({ type: "error", message: "Verification ke liye identity proof upload karna required hai." });
      return;
    }

    for (const file of [identityFile, certificateFile].filter(Boolean)) {
      const message = validateUploadFile(file);
      if (message) { setStatus({ type: "error", message }); return; }
    }
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const response = await registerPandit(formData);
      if (identityFile) {
        await uploadPanditDocument({ documentType: "identity", identityProofKind: identityKind, file: identityFile });
        setIdentityFile(null); setHasIdentityDocument(true);
      }
      if (certificateFile) {
        await uploadPanditDocument({ documentType: "qualification", file: certificateFile });
        setCertificateFile(null);
      }
      setStatus({ type: "success", message: response.message });
      await refreshUser();
      navigate("/pandit/dashboard", { replace: true });
    } catch (submissionError) {
      setStatus({
        type: "error",
        message:
          submissionError instanceof ApiError && submissionError.status === 401
            ? "Please login or create an account before registering as a Pandit Ji."
            : submissionError.message || "Unable to submit your profile.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isAuthLoading) return <AppPage title="Join the Pandit community"><StatePanel loading title="Getting your application ready…" /></AppPage>;
  if (!user) return (
    <>
      <Seo title="Register as Pandit Ji | Join Hawan Karao" description="Create a mobile-verified account and submit your professional details for review." noIndex />
      <AuthPageShell pandit eyebrow="JOIN THE PANDIT COMMUNITY" title="Share your knowledge." description="Start with a mobile-verified account. Next, add your professional details and verification documents.">
        <MobileOtpSignupForm submitLabel="Create account & continue" />
        <p className="mt-6 text-center text-sm text-stone-600">Already registered? <Link className="font-semibold text-orange-700" to="/login">Sign in to your account</Link></p>
      </AuthPageShell>
    </>
  );
  return (
    <>
      <Seo title="Your Pandit Application | Hawan Karao" description="Add your professional experience, puja expertise and verification documents." structuredData={registrationStructuredData} noIndex />
      <AppPage eyebrow="YOUR PROFESSIONAL JOURNEY" title={user.has_pandit_profile ? "Keep your practice up to date." : "Bring your experience closer."} description="Introduce your services, add supporting documents and submit your profile for review." backTo="/profile" backLabel="Your account">
        <div className="flow-steps"><span>1. Account ready</span><span className="is-current">2. Professional profile</span><span>3. Review & approval</span></div>
        {loadingExisting ? <StatePanel loading title="Loading professional details…" /> : loadError ? <StatePanel title="Your application could not be loaded" description={loadError}><button className="flow-button" onClick={() => setLoadAttempt((value) => value + 1)}>Try again</button></StatePanel> : <div className="registration-layout">
          <section className="flow-card">
            <h2>Tell us about your practice</h2><p className="flow-card-description">Required details help families understand your services. Email and a qualification certificate are optional.</p>
            {status.message && <Feedback type={status.type} title={status.type === "error" ? "Please check your application" : "Profile saved"}>{status.message}</Feedback>}
            <RegistrationForm formData={formData} handleSubmit={handleSubmit} handleChange={handleChange} rawLanguages={rawLanguages} setRawLanguages={setRawLanguages} rawPoojaTypes={rawPoojaTypes} setRawPoojaTypes={setRawPoojaTypes} updateListField={updateListField} handleAvailabilityToggle={handleAvailabilityToggle} identityKind={identityKind} setIdentityKind={setIdentityKind} hasIdentityDocument={hasIdentityDocument} identityFile={identityFile} setIdentityFile={setIdentityFile} setCertificateFile={setCertificateFile} isSubmitting={isSubmitting} />
          </section>
          <RegistrationPreview formData={formData} />
        </div>}
      </AppPage>
    </>
  );
}
