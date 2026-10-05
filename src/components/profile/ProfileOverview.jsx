/* eslint-disable react/prop-types */
import { CheckCircle2, Clock3, ShieldAlert, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cleanList } from "@/components/services/directoryUtils";

const statuses = {
  pending: { icon: Clock3, title: "Your profile is under review", description: "Your application is saved. Our team will review your details and supporting documents before approval." },
  verified: { icon: CheckCircle2, title: "Your professional profile is approved", description: "Your profile has passed review. Keep your details current and discuss arrangements directly with families." },
  rejected: { icon: ShieldAlert, title: "A few updates are needed", description: "Read the review note below, update the requested details or documents, then resubmit your profile." },
};

export default function ProfileOverview({ user, profile, documents, onEdit }) {
  const status = profile ? statuses[profile.verification_status] || statuses.pending : null;
  const StatusIcon = status?.icon;
  return (
    <div className="flow-stack">
      {profile && <section className={`profile-status profile-status--${profile.verification_status}`} aria-label="Application status">
        <div className="profile-status__title"><StatusIcon size={24} aria-hidden="true" /><h2>{status.title}</h2></div>
        <p>{status.description}</p>
        {profile.verification_status === "verified" && profile.is_active === false && <p>Your listing is currently inactive. Contact support if you need help.</p>}
        {profile.review_note && <blockquote><strong>Review note: </strong>{profile.review_note}</blockquote>}
        {profile.verification_status !== "verified" && <p>{documents.some((item) => item.document_type === "identity") ? "You can follow document review in the Documents section." : "Identity proof is missing. Add a document in the Documents section to complete your application."}</p>}
      </section>}
      <div className="flow-two-column">
        <section className="flow-card">
          <p className="flow-eyebrow">YOUR ACCOUNT</p><h2 className="mt-2">The essentials, in one place.</h2>
          <dl className="profile-details">
            <div><dt>Full name</dt><dd>{user.full_name}</dd></div>
            <div><dt>Account type</dt><dd>{profile ? "Pandit & customer" : "Customer"}</dd></div>
            <div><dt>Login mobile</dt><dd>{user.phone}</dd></div>
            <div className="profile-detail--wide"><dt>Email address</dt><dd>{user.email || "Not added yet"}</dd></div>
          </dl>
          <button type="button" className="flow-button flow-button--secondary mt-6" onClick={onEdit}>Edit account details<ArrowUpRight size={17} aria-hidden="true" /></button>
        </section>
        {profile ? <section className="flow-card">
          <p className="flow-eyebrow">PROFESSIONAL DETAILS</p><h2 className="mt-2">Your practice at a glance.</h2>
          <dl className="profile-details">
            <div><dt>Experience</dt><dd>{profile.experience} years</dd></div><div><dt>Service city</dt><dd>{profile.location || "Not listed"}</dd></div>
            <div><dt>Contact phone</dt><dd>{profile.contact_phone || user.phone}</dd></div><div className="profile-detail--wide"><dt>Contact email</dt><dd>{profile.contact_email || "Not provided"}</dd></div>
          </dl>
          <Link className="flow-button flow-button--secondary mt-6" to="/register-as-pandit">Edit professional profile<ArrowUpRight size={17} aria-hidden="true" /></Link>
        </section> : <section className="flow-card registration-preview">
          <p className="flow-eyebrow">YOUR NEXT MEANINGFUL MOMENT</p><h2 className="mt-2">Keep your traditions close.</h2>
          <p className="flow-card-description">Discover Pandit Ji by city and ritual, or share your own experience with families by creating a professional profile.</p>
          <div className="flow-actions"><Link to="/searchPandits" className="flow-button">Explore puja services</Link><Link to="/register-as-pandit" className="flow-button flow-button--secondary">Register as Pandit Ji</Link></div>
        </section>}
      </div>
      {profile && <section className="flow-card">
        <h2>Your ritual knowledge</h2><p className="flow-card-description">{profile.description || "Add a professional introduction to help families get to know you."}</p>
        {[["Puja specialisations", profile.pooja_types], ["Languages", profile.languages], ["Weekly availability", profile.availability]].map(([label, items]) => <div key={label}><h3 className="profile-section-label">{label}</h3><div className="profile-tags">{cleanList(items).length ? cleanList(items).map((item) => <span key={item}>{item}</span>) : <span>Not listed</span>}</div></div>)}
        <p className="flow-form-hint mt-5">Weekly availability is your general schedule, not a confirmation for a particular ceremony.</p>
      </section>}
    </div>
  );
}
