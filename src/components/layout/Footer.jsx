//frontend/src/components/layout/Footer.jsx
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const exploreLinks = [
  { label: "Home", to: "/" },
  { label: "About Hawan Karao", to: "/about" },
  { label: "Our Puja Services", to: "/searchPandits?city=&puja=" },
  { label: "Login", to: "/login" },
  { label: "Create Account", to: "/signup" },
  { label: "Register as Pandit Ji", to: "/register-as-pandit" },
];

const serviceLinks = [
  { label: "Griha Pravesh Puja", puja: "Griha Pravesh" },
  { label: "Satyanarayan Katha", puja: "Satyanarayan Katha" },
  { label: "Vivah Sanskar", puja: "Vivah" },
  { label: "Hawan & Yagya", puja: "Hawan" },
];

const footerLinkClass =
  "inline-flex items-center gap-1 text-sm leading-6 text-slate-600 transition-colors hover:text-orange-700 hover:underline hover:underline-offset-4";

export default function Footer() {
  return (
    <footer className="border-t border-orange-100 bg-orange-50/70 text-slate-800">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1fr] lg:px-8 lg:py-14">
        <div>
          <Link to="/" className="inline-flex items-center" aria-label="Hawan Karao home">
            <img
              src="/images/hawanKarao-logo.jpg"
              alt="Hawan Karao"
              className="h-14 w-auto object-contain"
            />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600">
            Find and book Pandit Ji online for Griha Pravesh, Satyanarayan Katha,
            Vivah Sanskar, Hawan and other traditional Hindu rituals.
          </p>
          <Link
            to="/searchPandits?city=&puja="
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-700 hover:text-orange-800"
          >
            Find a Pandit Ji <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-900">Explore</h2>
          <ul className="mt-5 space-y-3">
            {exploreLinks.map(({ label, to }) => (
              <li key={label}><Link to={to} className={footerLinkClass}>{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-900">Popular services</h2>
          <ul className="mt-5 space-y-3">
            {serviceLinks.map(({ label, puja }) => (
              <li key={label}>
                <Link
                  to={`/searchPandits?city=&puja=${encodeURIComponent(puja)}`}
                  className={footerLinkClass}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-900">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm text-slate-600">
            <li>
              <a href="tel:+917078496801" className={`${footerLinkClass} items-start`}>
                <Phone className="mt-1 h-4 w-4 shrink-0 text-orange-600" />
                +91 90459 95745
              </a>
            </li>
            <li>
              <a href="mailto:shivanshsingh255@gmail.com" className={`${footerLinkClass} items-start break-all`}>
                <Mail className="mt-1 h-4 w-4 shrink-0 text-orange-600" />
                shivanshsingh255@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-2 leading-6">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-orange-600" />
              Serving families across India
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-orange-200/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-center text-xs text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between md:text-left lg:px-8">
          <p>© {new Date().getFullYear()} Hawan Karao. All rights reserved.</p>
          <p>Online Pandit Ji booking for puja, hawan and Hindu rituals.</p>
        </div>
      </div>
    </footer>
  );
}
