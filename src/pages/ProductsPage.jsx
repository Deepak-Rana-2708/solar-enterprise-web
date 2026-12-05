import React, { useState } from "react";
import { PRODUCTS } from "../data/solarTechData";

export default function ProductsPage({ setPage }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", ...new Set(PRODUCTS.map((p) => p.category))];

  const filtered =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 space-y-10">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-lime-400">
          Product Experience
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
          Solar Panels, Inverters & Storage Systems
        </h1>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
              selectedCategory === cat
                ? "bg-lime-400 text-[#17251D]"
                : "bg-[#101A14] text-white/80 border border-white/10 hover:border-lime-400/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((prod) => (
          <div
            key={prod.id}
            className="rounded-2xl bg-[#101A14] border border-white/10 overflow-hidden flex flex-col"
          >
            <img src={prod.image} alt={prod.name} className="h-52 w-full object-cover" />
            <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
              <div>
                <div className="text-xs font-bold text-lime-400 uppercase">{prod.category}</div>
                <h2 className="text-xl font-bold mt-1">{prod.name}</h2>
                <p className="text-xs text-white/75 mt-2 leading-relaxed">{prod.specs}</p>

                <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-white/10 text-xs">
                  <div>
                    <span className="text-white/50 block">Efficiency</span>
                    <span className="font-bold text-lime-400">{prod.efficiency}</span>
                  </div>
                  <div>
                    <span className="text-white/50 block">Capacity</span>
                    <span className="font-bold">{prod.capacity}</span>
                  </div>
                  <div>
                    <span className="text-white/50 block">Warranty</span>
                    <span className="font-bold">{prod.warranty}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPage("contact")}
                className="w-full py-3 rounded-xl bg-lime-400 hover:bg-lime-300 text-[#17251D] font-bold text-sm transition cursor-pointer"
              >
                Enquire For Specification Sheet
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}