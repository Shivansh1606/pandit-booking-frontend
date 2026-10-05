/* eslint-disable react/prop-types */
import { ArrowUpRight, HeartHandshake, Phone, UserRoundCheck, Sprout } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import AppPage from "@/components/shared/AppPage";

const benefits = [
  { title: "Your account, in one place", description: "Keep your name and contact details up to date.", icon: UserRoundCheck },
  { title: "A familiar way to sign in", description: "Use your verified mobile number and password.", icon: Phone },
  { title: "Room for your expertise", description: "Apply as a Pandit Ji and follow your profile review.", icon: HeartHandshake },
];

export default function AuthPageShell({ eyebrow, title, description, children, pandit = false }) {
  return (
    <AppPage className="auth-experience">
      <div className="auth-layout">
        <aside className="auth-story flow-card">
          <div className="auth-story__copy">
            <span className="flow-icon"><Sprout size={26} aria-hidden="true" /></span>
            <p className="flow-eyebrow">A LITTLE CLOSER TO WHAT MATTERS</p>
            <h2>{pandit ? "Your knowledge. A wider community." : "Your traditions. Your own space."}</h2>
            <p>{pandit ? "Introduce your ritual knowledge to families looking for thoughtful guidance." : "A thoughtful place to begin, whether you’re planning a puja or sharing your experience."}</p>
            <ul>{benefits.map(({ title: label, description: copy, icon: Icon }) => <li key={label}><Icon size={20} aria-hidden="true" /><div><strong>{label}</strong><p>{copy}</p></div></li>)}</ul>
          </div>
          <img src="/images/pooja.png" alt="A diya glowing among flowers and puja offerings" width="1047" height="492" loading="lazy" />
        </aside>
        <div className="auth-form-card flow-card flow-form">
          {pandit ? <div className="flow-steps"><span className="is-current">1. Your account</span><span>2. Professional profile</span><span>3. Review</span></div> : <nav className="auth-tabs" aria-label="Account access"><NavLink to="/login" className={({ isActive }) => isActive ? "is-active" : ""}>Login</NavLink><NavLink to="/signup" className={({ isActive }) => isActive ? "is-active" : ""}>Sign up</NavLink></nav>}
          <header className="flow-heading"><p className="flow-eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></header>
          {children}
          {!pandit && <Link className="auth-partner-link" to="/register-as-pandit"><span>Are you a Pandit Ji?<strong>Join our community</strong></span><ArrowUpRight size={20} aria-hidden="true" /></Link>}
        </div>
      </div>
    </AppPage>
  );
}
