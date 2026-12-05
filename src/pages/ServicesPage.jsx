import React, { useState } from "react";
import { SERVICES } from "../data/solarTechData";

export default function ServicesPage({ setPage }) {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const active = SERVICES.find((s) => s.id === activeId) || SERVICES[0];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 space-y-10">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-lime-400">
          Solar Services
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
          Residential, Commercial, Industrial & Microgrid Solutions
        </h1>
      </div>

      <div className="flex flex-wrap gap-2">
        {SERVICES.map((srv) => (
          <button
            key={srv.id}
            type="button"
            onClick={() => setActiveId(srv.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
              activeId === srv.id
                ? "bg-lime-400 text-[#17251D]"
                : "bg-[#101A14] text-white/80 border border-white/10"
            }`}
          >
            {srv.title}
          </button>
        ))}
      </div>

      <div className="rounded-3xl bg-[#101A14] border border-white/10 overflow-hidden grid lg:grid-cols-2">
        <img src={active.image} alt={active.title} className="w-full h-72 lg:h-full object-cover" />
        <div className="p-8 sm:p-10 flex flex-col justify-between space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-lime-400">
              {active.tag}
            </span>
            <h2 className="text-3xl font-extrabold mt-2">{active.title}</h2>
            <p className="text-white/75 mt-3 leading-relaxed">{active.summary}</p>
          </div>
          <button
            type="button"
            onClick={() => setPage("contact")}
            className="self-start px-6 py-3.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-[#17251D] font-bold text-sm cursor-pointer"
          >
            Request {active.title} Proposal
          </button>
        </div>
      </div>
    </div>
  );
}