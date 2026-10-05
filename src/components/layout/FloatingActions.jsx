//frontend/src/components/layout/FloatingActions.jsx
import { ArrowUp, PhoneCall } from "lucide-react";
import { useEffect, useState } from "react";

const circularButtonClass =
  "app-floating-action fixed bottom-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:bottom-6 sm:h-12 sm:w-12";

export default function FloatingActions() {
  const [showScrollButton, setShowScrollButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollButton(window.scrollY > 400);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <>
      <a
        href="tel:+917078496801"
        className={`${circularButtonClass} left-4 border-orange-600 bg-orange-600 text-white hover:-translate-y-0.5 hover:bg-orange-700 sm:left-6`}
        aria-label="Call Hawan Karao"
        title="Contact Hawan Karao"
      >
        <PhoneCall className="h-5 w-5" />
      </a>

      <button
        type="button"
        onClick={scrollToTop}
        className={`${circularButtonClass} right-4 border-orange-200 bg-white text-orange-700 hover:-translate-y-0.5 hover:bg-orange-50 sm:right-6 ${
          showScrollButton
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
        aria-label="Scroll to top"
        title="Scroll to top"
        tabIndex={showScrollButton ? 0 : -1}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}
