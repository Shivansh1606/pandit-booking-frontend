//frontend/src/components/home/TrustHighlights.jsx
import { trustHighlights } from "@/data/homeContent";

export default function TrustHighlights() {
  return (
    <section className="border-y border-orange-100 bg-white" aria-label="Booking benefits">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px bg-orange-100 sm:grid-cols-2 lg:grid-cols-4">
        {trustHighlights.map(({ title, description, icon: Icon }) => (
          <article key={title} className="flex gap-4 bg-white px-6 py-7">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">{title}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
