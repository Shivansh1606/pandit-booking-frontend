import {
    BookOpen, Compass, HandHeart, HeartHandshake, Languages,
    MessageCircle, Search, ShieldCheck, Sprout, Users,
} from "lucide-react";

export const aboutHighlights = [
  { title: "Our story", caption: "Why we began", href: "#our-story", icon: BookOpen, tone: "peach" },
  { title: "Our values", caption: "What guides us", href: "#our-values", icon: HandHeart, tone: "sage" },
  { title: "Our community", caption: "Who we serve", href: "#our-community", icon: Users, tone: "rose" },
];

export const missionAndVision = [
  {
    label: "Our mission",
    title: "Less searching. More meaning.",
    description: "Make it easier to discover a suitable Pandit Ji, so families can spend more time preparing for the moments that matter. Technology should support a ceremony, never overshadow it.",
    icon: Sprout,
  },
  {
    label: "Our vision",
    title: "Traditions that feel within reach.",
    description: "A future where moving to a new city or having fewer personal contacts does not mean losing touch with family rituals. We want spiritual guidance to be easier to discover, in a language you understand.",
    icon: Compass,
  },
];

export const platformJourney = [
  {
    title: "Start with your ceremony",
    description: "Choose your city and the puja, hawan or sanskar your family is planning.",
    icon: Search,
  },
  {
    title: "Get to know your Pandit Ji",
    description: "Explore profile details, including experience, languages and ritual specialisations.",
    icon: Users,
  },
  {
    title: "Make the details personal",
    description: "Discuss availability, family customs, samagri and charges directly before making arrangements.",
    icon: MessageCircle,
  },
];

export const platformValues = [
  {
    title: "Tradition first",
    description: "Vidhi, mantra and spiritual guidance come from Pandit Ji. Our role is to make that connection easier.",
    icon: BookOpen,
    tone: "peach",
  },
  {
    title: "Clarity at every step",
    description: "Useful profile details and clear review status help you understand your options before deciding.",
    icon: ShieldCheck,
    tone: "sage",
  },
  {
    title: "Room for every custom",
    description: "Family traditions differ. We encourage a conversation about the practices that matter to you.",
    icon: HeartHandshake,
    tone: "rose",
  },
  {
    title: "A familiar language",
    description: "Language is part of feeling included. Explore profiles to find guidance your family can follow.",
    icon: Languages,
    tone: "blue",
  },
];

export const communitySupport = [
  {
    id: "families",
    label: "For families",
    eyebrow: "YOUR FAMILY. YOUR TRADITIONS.",
    title: "A little less planning. A little more togetherness.",
    description: "Whether it is a Griha Pravesh, Satyanarayan Katha, wedding or Hawan, start with the information that helps you find suitable guidance.",
    points: [
      "Discover Pandit profiles by city and ceremony",
      "Explore languages, experience and puja expertise",
      "Discuss your preferred date and family customs",
    ],
    action: "Explore puja services",
    to: "/searchPandits?city=&puja=",
    icon: HeartHandshake,
  },
  {
    id: "pandits",
    label: "For Pandit Ji",
    eyebrow: "YOUR KNOWLEDGE. A WIDER COMMUNITY.",
    title: "Bring your experience to families looking for guidance.",
    description: "Create a professional profile that introduces your ritual knowledge, languages, location and availability. Your application goes through review before approval.",
    points: [
      "Present your experience and supported puja types",
      "Submit the documents requested during registration",
      "Follow your application status from your profile",
    ],
    action: "Register as Pandit Ji",
    to: "/register-as-pandit",
    icon: Users,
  },
];

export const aboutQuestions = [
  {
    question: "What does profile review mean?",
    answer: "Pandit registration includes profile information and supporting documents for review. A pending application is not an approved profile. Review status is one part of your decision; discuss ritual requirements and arrangements directly with Pandit Ji.",
  },
  {
    question: "What should I confirm before a ceremony?",
    answer: "Confirm the date, time, venue, language, ceremony scope, samagri responsibilities and charges with Pandit Ji. A preferred date or a booking entry is not a substitute for a direct availability confirmation.",
  },
  {
    question: "Can I join if I already have a user account?",
    answer: "Yes. Sign in to your existing account and open Register as Pandit to complete your professional details and requested documents. If you have already applied, check the review status on your profile instead of starting a duplicate application.",
  },
];

export const aboutStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      name: "About Hawan Karao",
      description: "The purpose, values and community behind Hawan Karao, a platform connecting families with Pandit Ji for puja, hawan and Hindu ceremonies.",
      inLanguage: "en-IN",
      about: { "@type": "Organization", name: "Hawan Karao" },
    },
    {
      "@type": "Organization",
      name: "Hawan Karao",
      description: "An online platform for discovering Pandit Ji and planning traditional Hindu puja, hawan and sanskar.",
      email: "shivanshsingh255@gmail.com",
      telephone: "+91-7078496801",
    },
  ],
};
