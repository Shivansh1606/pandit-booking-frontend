import { BookOpen, Flame, Heart, House, Sparkles, Sun } from "lucide-react";

export const citySuggestions = ["Delhi", "Noida", "Ghaziabad", "Gurugram", "Mumbai", "Bengaluru", "Pune", "Lucknow"];

export const ritualShortcuts = [
  { name: "Griha Pravesh", caption: "A new home", query: "Griha Pravesh", icon: House, tone: "peach" },
  { name: "Satyanarayan", caption: "Family blessings", query: "Satyanarayan Katha", icon: BookOpen, tone: "sage" },
  { name: "Vivah Sanskar", caption: "Together, always", query: "Vivah", icon: Heart, tone: "rose" },
  { name: "Hawan", caption: "Sacred rituals", query: "Hawan", icon: Flame, tone: "amber" },
  { name: "Ganesh Puja", caption: "New beginnings", query: "Ganesh Puja", icon: Sparkles, tone: "lavender" },
  { name: "Rudrabhishek", caption: "Shiva worship", query: "Rudrabhishek", icon: Sun, tone: "blue" },
];

export const featuredRituals = [
  { name: "Griha Pravesh Puja", category: "FOR YOUR NEW HOME", description: "Welcome your next chapter with a meaningful beginning.", image: "/images/service-6.jpg", alt: "Decorated kalash with coconut and flowers", query: "Griha Pravesh" },
  { name: "Vivah Sanskar", category: "FOR YOUR BIG DAY", description: "Honour your family traditions, from sankalp to pheras.", image: "/images/service-3.jpg", alt: "A couple joining hands during a wedding ritual", query: "Vivah" },
  { name: "Ganesh Puja", category: "FOR NEW BEGINNINGS", description: "Make space for devotion before a new journey.", image: "/images/service-1.jpg", alt: "Lord Ganesha idol surrounded by flowers and a diya", query: "Ganesh Puja" },
];

export function ritualSearchUrl(city = "", puja = "") {
  return `/searchPandits?${new URLSearchParams({ city: city.trim(), puja: puja.trim() })}`;
}
