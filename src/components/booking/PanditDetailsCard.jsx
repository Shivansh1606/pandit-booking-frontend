/* eslint-disable react/prop-types */
import { useState } from "react";
import { MapPin, Star } from "lucide-react";
import { getInitials } from "@/components/shared/formUtils";

export default function PanditDetailsCard({ pandit }) {
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <section className="flow-card">
      <div className="booking-identity">
        {pandit.profile_pic_url && !imageFailed ? <img className="flow-avatar object-cover" src={pandit.profile_pic_url} alt="" onError={() => setImageFailed(true)} /> : <span className="flow-avatar" aria-hidden="true">{getInitials(pandit.name)}</span>}
        <div><p className="flow-eyebrow">MEET YOUR PANDIT JI</p><h2>{pandit.name}</h2><p className="flex items-center gap-1"><MapPin size={13} aria-hidden="true" />{pandit.location || "City not listed"}</p></div>
      </div>
      <dl className="profile-details">
        <div><dt>Experience</dt><dd>{Number(pandit.experience) || 0} years of practice</dd></div>
        <div><dt>Community reviews</dt><dd>{Number(pandit.review_count) > 0 ? <span className="flex items-center gap-1"><Star size={15} aria-hidden="true" />{Number(pandit.rating).toFixed(1)} · {pandit.review_count} reviews</span> : "No reviews yet"}</dd></div>
      </dl>
      <h3 className="profile-section-label">About their practice</h3>
      <p className="mt-2 text-sm text-stone-600">{pandit.description || "An introduction has not been added yet."}</p>
      {[["Puja specialisations", pandit.pooja_types], ["Languages", pandit.languages], ["Usual working days", pandit.availability]].map(([label, values]) => <div key={label}><h3 className="profile-section-label">{label}</h3><div className="profile-tags">{Array.isArray(values) && values.length ? values.map((value, index) => <span key={`${value}-${index}`}>{value}</span>) : <p className="flow-form-hint">Not provided</p>}</div></div>)}
      <p className="booking-preference-note">Working days are profile preferences, not live availability. Please confirm the date and muhurat directly with Pandit Ji.</p>
    </section>
  );
}
