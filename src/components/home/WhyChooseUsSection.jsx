//frontend/src/components/home/WhyChooseUsSection.jsx
import { CheckCircle2 } from "lucide-react";
import { occasions, reasonsToChoose } from "@/data/homeContent";
import SectionHeading from "./SectionHeading";

export default function WhyChooseUsSection() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-8">
            <SectionHeading
              align="left"
              eyebrow="Why Hawan Karao"
              title="Tradition, convenience and clarity in one experience"
              description="Finding the right Pandit Ji often depends on personal references and multiple phone calls. Hawan Karao brings useful profile information and scheduling into one simple journey."
            />

            <div className="mt-8 rounded-2xl border border-orange-100 bg-orange-50 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Puja support for important occasions</h3>
              <ul className="mt-4 space-y-3">
                {occasions.map((occasion) => (
                  <li key={occasion} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                    {occasion}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {reasonsToChoose.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
