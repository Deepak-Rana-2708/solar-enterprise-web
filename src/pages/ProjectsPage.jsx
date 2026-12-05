import React from "react";
import { PROJECTS } from "../data/solarTechData";

export default function ProjectsPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 space-y-10">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-lime-400">
          Installation Portfolio
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
          Verified Solar & Storage Deployments
        </h1>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((p) => (
          <div key={p.title} className="rounded-2xl bg-[#101A14] border border-white/10 overflow-hidden">
            <img src={p.image} alt={p.title} className="h-52 w-full object-cover" />
            <div className="p-6 space-y-2">
              <div className="text-xs font-bold text-lime-400">{p.capacity}</div>
              <h2 className="text-xl font-bold">{p.title}</h2>
              <div className="text-xs text-white/60">
                {p.location} • Annual Yield: {p.yield}
              </div>
              <p className="text-sm text-white/75 pt-2">{p.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}