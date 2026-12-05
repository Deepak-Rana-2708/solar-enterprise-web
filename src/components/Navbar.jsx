import React, { useState } from "react";
import { Sun, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "products", label: "Products" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ page, setPage }) {
  const [open, setOpen] = useState(false);

  const navigate = (id) => {
    setPage(id);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#17251D]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate("home")}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-[#176B45] border border-lime-400/40 flex items-center justify-center">
            <Sun className="w-5 h-5 text-lime-400" />
          </div>
          <div>
            <span className="font-extrabold tracking-tight text-lg text-white block leading-none">
              AETHER<span className="text-lime-400">SOLAR</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-white/60">
              Clean Grid Tech
            </span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className={`text-sm font-semibold transition cursor-pointer ${
                page === item.id ? "text-lime-400" : "text-white/80 hover:text-lime-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:block">
          <button
            type="button"
            onClick={() => navigate("contact")}
            className="px-5 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-[#17251D] text-sm font-bold transition cursor-pointer"
          >
            Calculate Savings
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg text-white hover:bg-white/10"
          aria-label="Toggle navigation"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#17251D] border-b border-white/10 px-6 py-4 space-y-3">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className="block w-full text-left py-2 text-base font-semibold text-white/90 hover:text-lime-400"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}