//frontend/src/data/homeContent.js
import {
  BadgeCheck,
  CalendarCheck2,
  IndianRupee,
  Flame,
  HeartHandshake,
  Languages,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";

export const trustHighlights = [
  {
    title: "Verified Pandit Ji",
    description: "Profiles with experience, languages, location and puja expertise.",
    icon: BadgeCheck,
  },
  {
    title: "Traditional Vidhi",
    description: "Puja and sanskar performed with authentic Vedic rituals.",
    icon: Flame,
  },
  {
    title: "Flexible Booking",
    description: "Choose a suitable puja, date and available time slot online.",
    icon: CalendarCheck2,
  },
  {
    title: "Clear Information",
    description: "Review Pandit Ji details before confirming your booking.",
    icon: ShieldCheck,
  },
];

export const pujaServices = [
  {
    name: "Griha Pravesh Puja",
    description:
      "Begin life in your new home with Vastu Shanti, kalash sthapana and traditional Griha Pravesh rituals.",
    image: "/images/service-1.jpg",
    searchTerm: "Griha Pravesh",
  },
  {
    name: "Satyanarayan Katha",
    description:
      "Book an experienced Pandit Ji for Satyanarayan Bhagwan ki katha, puja, aarti and complete vidhi.",
    image: "/images/service-2.jpg",
    searchTerm: "Satyanarayan Katha",
  },
  {
    name: "Vivah Sanskar",
    description:
      "Plan your wedding rituals with a knowledgeable Pandit Ji for pheras, mantra and complete Vivah Sanskar.",
    image: "/images/service-3.jpg",
    searchTerm: "Vivah",
  },
  {
    name: "Rudrabhishek Puja",
    description:
      "Perform Lord Shiva Rudrabhishek with proper samagri guidance, mantra chanting and sankalp.",
    image: "/images/service-4.jpg",
    searchTerm: "Rudrabhishek",
  },
  {
    name: "Hawan & Yagya",
    description:
      "Invite positivity into your home with a traditional Hawan or Yagya conducted according to Vedic customs.",
    image: "/images/service-5.jpg",
    searchTerm: "Hawan",
  },
  {
    name: "Ganesh Puja",
    description:
      "Seek the blessings of Lord Ganesha before a new beginning, business opening or important family occasion.",
    image: "/images/service-6.jpg",
    searchTerm: "Ganesh Puja",
  },
];

export const bookingSteps = [
  {
    title: "Search by city and puja",
    description:
      "Tell us your location and the ritual you want to organise for your family.",
    icon: Search,
  },
  {
    title: "Choose your Pandit Ji",
    description:
      "Compare experience, languages, puja expertise, availability and rating.",
    icon: UserCheck,
  },
  {
    title: "Select date and time",
    description:
      "Pick a convenient slot and confirm your puja booking in a few simple steps.",
    icon: CalendarCheck2,
  },
];

export const reasonsToChoose = [
  {
    title: "Right Pandit for every occasion",
    description:
      "From daily puja and festival rituals to weddings and Griha Pravesh, find relevant expertise in one place.",
    icon: Sparkles,
  },
  {
    title: "Language-friendly experience",
    description:
      "Check the languages spoken by each Pandit Ji so every mantra and ritual can be explained clearly.",
    icon: Languages,
  },
  {
    title: "Location-based discovery",
    description:
      "Search for Pandit Ji in your city and reduce the effort of finding trusted local contacts.",
    icon: MapPin,
  },
  {
    title: "Simple and transparent journey",
    description:
      "See profile information, select the service and schedule before you confirm the appointment.",
    icon: IndianRupee,
  },
  {
    title: "Respect for family traditions",
    description:
      "Share your customs and requirements so the ceremony can be planned around your family traditions.",
    icon: HeartHandshake,
  },
  {
    title: "Authentic spiritual guidance",
    description:
      "Connect with experienced Pandits who understand Vedic rituals and the meaning behind each step.",
    icon: ShieldCheck,
  },
];

export const occasions = [
  "Griha Pravesh and Vastu Shanti",
  "Vivah, engagement and anniversary rituals",
  "Namkaran, Mundan and other family sanskar",
  "Satyanarayan Katha and Ramayan Path",
  "Hawan, Yagya and festival puja",
  "Business opening and new beginning puja",
];

export const frequentlyAskedQuestions = [
  {
    question: "How can I book a Pandit Ji online?",
    answer:
      "Choose your city and puja, explore available Pandit profiles, and select a service and preferred date. Discuss the ceremony details directly before finalising your arrangements.",
  },
  {
    question: "Can I choose a Pandit Ji by language and puja expertise?",
    answer:
      "Yes. Each profile shows languages, experience, location and supported pooja types so you can select a Pandit Ji suited to your family and ritual.",
  },
  {
    question: "Which puja services can I find on Hawan Karao?",
    answer:
      "You can search for Griha Pravesh, Satyanarayan Katha, Vivah Sanskar, Rudrabhishek, Ganesh Puja, Hawan, Yagya and many other traditional rituals.",
  },
  {
    question: "Can I select my preferred date and time?",
    answer:
      "You can select your preferred date and time while planning a booking. Confirm the Pandit Ji’s availability and the ceremony arrangements directly before making final plans.",
  },
  {
    question: "How do Pandits register on the platform?",
    answer:
      "Pandits can use the Register as Pandit Ji form to share their experience, availability, languages, location and puja specialisations.",
  },
];

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Hawan Karao",
      description:
        "Online platform to find and book experienced Pandit Ji for puja, hawan and Hindu rituals.",
      inLanguage: ["en-IN", "hi-IN"],
    },
    {
      "@type": "Service",
      name: "Online Pandit Ji Booking",
      serviceType: "Pandit booking for puja, hawan and Hindu rituals",
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      provider: {
        "@type": "Organization",
        name: "Hawan Karao",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: frequentlyAskedQuestions.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
  ],
};
