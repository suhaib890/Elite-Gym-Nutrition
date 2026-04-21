import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 text-sm text-white/65 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <p>Orbit Nutrition is structured for production with a React client and Express API.</p>
          <p>Goal-based fueling for cutting, building, and gaining.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/" className="rounded-full border border-white/10 px-4 py-2 text-white/75 transition hover:border-white/20 hover:text-white">
            Home
          </Link>
          <Link to="/protocol" className="rounded-full border border-white/10 px-4 py-2 text-white/75 transition hover:border-white/20 hover:text-white">
            Protocol
          </Link>
          <Link to="/meals" className="rounded-full border border-white/10 px-4 py-2 text-white/75 transition hover:border-white/20 hover:text-white">
            Meals
          </Link>
          <Link to="/supplements" className="rounded-full border border-white/10 px-4 py-2 text-white/75 transition hover:border-white/20 hover:text-white">
            Supplements
          </Link>
        </div>
      </div>
    </footer>
  );
}
