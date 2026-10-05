import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, Clock3, Flame } from "lucide-react";
import Seo from "@/components/Seo";
import AppPage, { StatePanel } from "@/components/shared/AppPage";
import { useBookingResource } from "@/components/booking/useBookingResource";
import "@/styles/booking-workspace.css";

export default function ServiceCatalogue() {
  const { slug } = useParams();
  const [page, setPage] = useState(1);
  const resource = useBookingResource(slug ? `/services/${encodeURIComponent(slug)}/` : `/services/?page=${page}`, false);
  const services = slug ? [resource.data].filter(Boolean) : resource.data?.results || [];
  return <>
    <Seo title={`${slug && resource.data ? resource.data.name : "Puja Service Catalogue"} | Hawan Karao`} description={resource.data?.summary || "Explore reviewed ritual outlines, inclusions and preparation guidance before requesting a personalised Pandit quote."} />
    <AppPage eyebrow="CLEAR SCOPE. MEANINGFUL BEGINNINGS." title={slug && resource.data ? resource.data.name : "Find the right ritual."} description="Explore published service details. Your final scope, duration and price are agreed in a personalised quote." backTo={slug ? "/services" : "/searchPandits"} backLabel={slug ? "All services" : "Explore Pandit Ji"}>
      {resource.loading ? <StatePanel loading title="Opening the catalogue…" /> : resource.error ? <StatePanel title="Catalogue unavailable" description={resource.error}><button className="flow-button" onClick={resource.refresh}>Try again</button></StatePanel> : !services.length ? <StatePanel title="Our reviewed catalogue is being prepared." description="Services will appear here after the team publishes their scope and preparation details. No prices or availability are assumed." /> : <div className={slug ? "booking-detail-stack" : "booking-grid"}>
        {services.map((service) => <article key={service.id} className="flow-card shadow-sm">
          <span className="flow-icon mb-4"><Flame size={24} aria-hidden="true" /></span><h2>{service.name}</h2><p className="flow-card-description">{service.summary}</p>
          <p className="booking-meta"><Clock3 size={16} aria-hidden="true" />Typical duration: {service.duration_minutes} minutes · quote may vary</p>
          {slug ? <><p className="booking-description">{service.description}</p><div className="booking-grid mt-6">{[["Included in the outline", service.inclusions], ["Not included by default", service.exclusions], ["Prepare with confidence", service.preparation]].map(([title, items]) => <section key={title}><h3>{title}</h3><ul className="booking-checklist">{items.map((item, index) => <li key={index}>{item}</li>)}</ul>{!items.length && <p className="flow-form-hint">Discuss this in your quote.</p>}</section>)}</div><Link className="flow-button mt-6" to={`/services/${slug}/providers`}>Find an approved offering<ArrowUpRight size={18} /></Link></> : <Link className="flow-back mt-4" to={`/services/${service.slug}`}>View service details<ArrowUpRight size={17} /></Link>}
        </article>)}
      </div>}
      {!slug && resource.data && <div className="flow-actions"><button className="flow-button flow-button--secondary" disabled={!resource.data.previous} onClick={() => setPage(page - 1)}>Previous</button><span>Page {page}</span><button className="flow-button flow-button--secondary" disabled={!resource.data.next} onClick={() => setPage(page + 1)}>Next</button></div>}
    </AppPage>
  </>;
}

export function ServiceProviders() {
  const { slug } = useParams();
  const [page, setPage] = useState(1);
  const [pincode, setPincode] = useState("");
  const resource = useBookingResource(`/offerings/?service=${encodeURIComponent(slug)}&page=${page}&pincode=${encodeURIComponent(pincode)}`, false);
  return <><Seo title="Approved service offerings | Hawan Karao" description="Find activated Pandit service offerings in supported local areas." noIndex /><AppPage eyebrow="YOUR AREA. YOUR TRADITIONS." title="Find a service offering." description="Only activated provider-service combinations are shown. A listed offering is not a guarantee of availability." backTo={`/services/${slug}`} backLabel="Service details">
    <form className="flow-card flow-form shadow-sm mb-6" onSubmit={(event) => { event.preventDefault(); setPincode(new FormData(event.currentTarget).get("pincode").trim()); setPage(1); }}><label className="flow-field">Your pincode (optional)<input name="pincode" inputMode="numeric" pattern="[1-9][0-9]{5}" maxLength={6} placeholder="e.g. 201301" /></label><button className="flow-button" type="submit">Find offerings</button></form>
    {resource.loading ? <StatePanel loading title="Checking approved offerings…" /> : resource.error ? <StatePanel title="Could not load offerings" description={resource.error}><button className="flow-button" onClick={resource.refresh}>Try again</button></StatePanel> : <><div className="booking-grid">{resource.data.results.map((offering) => <article key={offering.id} className="flow-card shadow-sm"><p className="flow-eyebrow">{offering.service.name}</p><h2>{offering.pandit_name}</h2><p className="flow-card-description">{offering.city} · {offering.languages.join(", ")}</p><p className="flow-form-hint">Supported pincodes: {offering.pincodes.join(", ")}</p><Link className="flow-button mt-5" to={`/book-pandit/${offering.pandit}`}>View profile & request</Link></article>)}</div>{!resource.data.results.length && <StatePanel title="No active offerings for this area yet." description="Try another supported area or check again after the team activates local service coverage." />}<div className="flow-actions"><button className="flow-button flow-button--secondary" disabled={!resource.data.previous} onClick={() => setPage(page - 1)}>Previous</button><span>Page {page}</span><button className="flow-button flow-button--secondary" disabled={!resource.data.next} onClick={() => setPage(page + 1)}>Next</button></div></>}
  </AppPage></>;
}
