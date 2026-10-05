//frontend/src/components/home/HomeCtaSection.jsx
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function HomeCtaSection() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-orange-200 bg-gradient-to-r from-orange-600 to-amber-500 px-6 py-12 text-white shadow-sm sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-14">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-100">Plan your puja with ease</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Ready to find a Pandit Ji for your next ceremony?</h2>
          <p className="mt-4 max-w-2xl leading-7 text-orange-50">
            Search by your city and puja requirement, review suitable profiles and choose a convenient booking slot.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:pl-8">
          <Button asChild className="h-12 bg-white px-6 text-orange-700 shadow-sm hover:bg-orange-50 hover:text-orange-800">
            <Link to="/searchPandits?city=&puja=">Book Pandit Ji <ArrowRight className="h-4 w-4" /></Link>
          </Button>
          <Button asChild variant="outline" className="h-12 border-white/60 bg-transparent px-6 text-white shadow-sm hover:bg-white/10 hover:text-white">
            <a href="tel:+917078496801"><Phone className="h-4 w-4" />Call for help</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
