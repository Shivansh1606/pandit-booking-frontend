/* eslint-disable react/prop-types */
import { ArrowLeft, CircleAlert, LoaderCircle, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import "@/styles/app-flows.css";

export default function AppPage({ eyebrow, title, description, backTo, backLabel = "Back", children, className = "" }) {
  return (
    <div className={`flow-page ${className}`}>
      <div className="flow-container">
        {backTo && <Link to={backTo} className="flow-back"><ArrowLeft size={16} aria-hidden="true" />{backLabel}</Link>}
        {title && <header className="flow-heading"><p className="flow-eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p>{description}</p>}</header>}
        {children}
        <div className="flow-signoff"><span aria-hidden="true">॥</span><p>Tradition. Together.</p></div>
      </div>
    </div>
  );
}

export function Feedback({ type = "info", title, children }) {
  return <div className={`flow-feedback flow-feedback--${type}`} role={type === "error" ? "alert" : "status"}><CircleAlert size={19} aria-hidden="true" /><div>{title && <strong>{title}</strong>}<div>{children}</div></div></div>;
}

export function StatePanel({ loading = false, title, description, children }) {
  const Icon = loading ? LoaderCircle : ShieldCheck;
  return <div className="flow-state flow-card" role={loading ? "status" : undefined}><span className={`flow-state__icon ${loading ? "flow-loading" : ""}`}><Icon size={27} aria-hidden="true" /></span><h2>{title}</h2>{description && <p>{description}</p>}{children}</div>;
}
