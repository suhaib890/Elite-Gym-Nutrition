import { NavLink } from "react-router-dom";
import { usePlan } from "../context/PlanContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/protocol", label: "Protocol" },
  { to: "/meals", label: "Meals" },
  { to: "/supplements", label: "Supplements" },
  { to: "/weight-loss", label: "Weight Loss" },
  { to: "/muscle-build", label: "Muscle Build" },
  { to: "/weight-gain", label: "Weight Gain" }
];

export default function Navbar() {
  const { planCount } = usePlan();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="font-display text-2xl font-bold tracking-wide text-sand">
          Orbit Nutrition
        </NavLink>

        <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 xl:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive ? "bg-white text-ink" : "text-white/70 hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="glass-panel rounded-full px-4 py-2 text-sm font-semibold text-sand">
            Plan Items: {planCount}
          </div>
          <NavLink to="/join-club" className="hidden xl:block bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all transform hover:scale-105 shadow-[0_10px_20px_rgba(239,68,68,0.2)] hover:shadow-[0_15px_30px_rgba(239,68,68,0.4)]">
            JOIN CLUB
          </NavLink>
        </div>
      </div>

      <nav className="border-t border-white/5 px-4 py-3 xl:hidden">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition ${
                  isActive ? "bg-white text-ink" : "border border-white/10 bg-white/5 text-white/70 hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
