import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function AppLayout() {
  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute left-[-8rem] top-16 h-72 w-72 rounded-full bg-sky/20 blur-3xl animate-pulse-glow" />
      <div className="pointer-events-none absolute right-[-8rem] top-64 h-80 w-80 rounded-full bg-coral/20 blur-3xl animate-pulse-glow" />
      <Navbar />
      <main className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
