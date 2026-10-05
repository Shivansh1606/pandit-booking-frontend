//frontend/src/components/Layout.jsx
import { Outlet } from "react-router-dom";
import FloatingActions from "@/components/layout/FloatingActions";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import MobileAppNav from "@/components/layout/MobileAppNav";
import "@/styles/home-app.css";

export default function Layout() {
  return (
    <div className="app-layout is-app-page flex min-h-screen flex-col bg-slate-50">
      <Header />
      <main id="main-content" className="flex-grow">
        <Outlet />
      </main>
      <div className="hidden md:block"><Footer /></div>
      <FloatingActions />
      <MobileAppNav />
    </div>
  );
}
