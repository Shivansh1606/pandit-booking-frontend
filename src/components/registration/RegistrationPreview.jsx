/* eslint-disable react/prop-types */
import { ShieldCheck } from "lucide-react";
import { getInitials } from "@/components/shared/formUtils";

export default function RegistrationPreview({ formData }) {
  return (
    <aside className="flow-card registration-preview">
      <span className="flow-avatar" aria-hidden="true">{getInitials(formData.name)}</span>
      <p className="flow-eyebrow">YOUR PROFILE PREVIEW</p><h2 className="mt-2">{formData.name || "Your name"}</h2>
      <p className="flow-card-description">{formData.description || "Your introduction will help families get to know your approach to rituals."}</p>
      <dl>
        <dt>Experience</dt><dd>{formData.experience !== "" ? `${formData.experience} years` : "Add your experience"}</dd>
        <dt>Service city</dt><dd>{formData.location || "Add your service city"}</dd>
        <dt>Languages</dt><dd>{formData.languages.join(", ") || "Add the languages you speak"}</dd>
        <dt>Puja expertise</dt><dd>{formData.pooja_types.join(", ") || "Add your ritual specialisations"}</dd>
        <dt>Weekly availability</dt><dd>{formData.availability.join(", ") || "Choose your usual days"}</dd>
      </dl>
      <p className="registration-note"><ShieldCheck size={20} aria-hidden="true" />This is a preview, not a public listing. New or updated applications remain pending until reviewed.</p>
    </aside>
  );
}
