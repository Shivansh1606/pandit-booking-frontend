/* eslint-disable react/prop-types */
import { ArrowUpRight, Award, BadgeCheck, Languages, MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cleanList } from "./directoryUtils";

export default function PanditCard({ pandit }) {
  const name = pandit.name?.trim() || "Pandit Ji";
  const initials = name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  const pujas = cleanList(pandit.pooja_types);
  const languages = cleanList(pandit.languages);
  const experience = pandit.experience == null ? NaN : Number(pandit.experience);
  const rating = Number(pandit.rating);
  const reviews = Number(pandit.review_count);
  const hasRating = reviews > 0 && rating > 0 && rating <= 5;

  return (
    <article className="services-pandit-card shadow-sm">
      <div className="services-pandit-card__identity">
        <Avatar className="services-avatar">
          <AvatarImage src={pandit.profile_pic_url || undefined} alt="" loading="lazy" className="object-cover" />
          <AvatarFallback className="services-avatar__fallback">{initials}</AvatarFallback>
        </Avatar>
        <div className="services-pandit-card__name">
          {/* The public directory endpoint only returns active, reviewed profiles. */}
          <span className="services-reviewed"><BadgeCheck size={13} aria-hidden="true" />Profile reviewed</span>
          <h3>{name}</h3>
          <p><MapPin size={14} aria-hidden="true" />{pandit.location || "Location not listed"}</p>
        </div>
      </div>
      <div className="services-pandit-facts">
        <p><Award size={16} aria-hidden="true" />{Number.isFinite(experience) && experience >= 0 ? `${experience} ${experience === 1 ? "year" : "years"} of experience` : "Experience not listed"}</p>
        <p><Languages size={16} aria-hidden="true" /><span>{languages.length ? languages.join(", ") : "Languages not listed"}</span></p>
      </div>
      <div className="services-pandit-expertise">
        <p className="services-eyebrow">PUJA EXPERTISE</p>
        {pujas.length ? <ul>{pujas.slice(0, 3).map((puja) => <li key={puja}>{puja}</li>)}{pujas.length > 3 && <li>+{pujas.length - 3} more</li>}</ul> : <p className="services-muted">Discuss ritual details with Pandit Ji.</p>}
      </div>
      {hasRating && <p className="services-rating" aria-label={`${rating.toFixed(1)} out of 5 from ${reviews} reviews`}><Star size={14} aria-hidden="true" /><strong>{rating.toFixed(1)}</strong><span>({reviews} {reviews === 1 ? "review" : "reviews"})</span></p>}
      <Link className="services-card-link" to={`/book-pandit/${encodeURIComponent(pandit.id)}`} aria-label={`View profile of ${name}`}><span>View profile & plan puja</span><ArrowUpRight size={18} aria-hidden="true" /></Link>
    </article>
  );
}
