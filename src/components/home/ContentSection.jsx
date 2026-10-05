//frontend/src/components/home/ContentSection.jsx
import { BookOpenCheck, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function ContentSection() {
  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="meaningful-puja-heading">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-orange-100 bg-orange-50 p-3 shadow-sm">
          <img
            src="/images/hawan-bg.jpg"
            alt="Traditional Hindu hawan and puja ceremony"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
          <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-sm backdrop-blur">
            <p className="flex items-center gap-2 font-semibold text-slate-900">
              <HeartHandshake className="h-5 w-5 text-orange-600" />
              Your traditions deserve thoughtful planning
            </p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">A meaningful puja experience</p>
          <h2 id="meaningful-puja-heading" className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            More than a booking—support for your family ritual
          </h2>
          <div className="mt-6 space-y-5 text-base leading-7 text-slate-600">
            <p>
              Every puja has a purpose, from welcoming prosperity into a new home to seeking blessings before marriage or a new business. The right Pandit Ji helps your family understand the sankalp, mantra and sequence of the ceremony.
            </p>
            <p>
              Hawan Karao helps you discover Pandits by city, language and ritual expertise. You can review available information before booking instead of depending only on an unknown contact or last-minute search.
            </p>
            <p>
              Before the ceremony, discuss your family tradition, preferred language, samagri requirements and venue details directly so the puja can be prepared with care.
            </p>
          </div>

          <Button asChild className="mt-8 h-11 bg-orange-600 px-6 text-white shadow-sm hover:bg-orange-700">
            <Link to="/about"><BookOpenCheck className="h-4 w-4" />Learn about Hawan Karao</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
