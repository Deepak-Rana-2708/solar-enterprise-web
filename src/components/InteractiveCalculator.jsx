import React, { useState } from "react";
import { Sliders, Zap, Leaf, ArrowRight } from "lucide-react";

export default function InteractiveCalculator({ onNavigateContact }) {
  const [monthlyBill, setMonthlyBill] = useState(6000);
  const [roofArea, setRoofArea] = useState(900);
  const [systemType, setSystemType] = useState("Hybrid");

  const estimatedKw = Math.max(
    2,
    Math.min(Math.round(roofArea / 100), Math.round((monthlyBill / 1000) * 1.1))
  );
  const ratePerKw = systemType === "Hybrid" ? 78000 : 58000;
  const estimatedCost = estimatedKw * ratePerKw;
  const monthlySavings = Math.round(monthlyBill * 0.85);
  const annualSavings = monthlySavings * 12;
  const paybackYears = (estimatedCost / Math.max(annualSavings, 1)).toFixed(1);
  const co2SavedTons = (estimatedKw * 1.35).toFixed(1);

  const savingsBarWidth = Math.min(100, Math.round((monthlySavings / 15000) * 100));
  const offsetBarWidth = Math.min(100, Math.round((estimatedKw / 25) * 100));

  return (
    <div className="rounded-3xl bg-white text-[#17251D] p-6 sm:p-10 shadow-2xl border border-black/10">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Controls */}
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-2 text-[#176B45] font-bold text-xs uppercase tracking-widest">
            <Sliders className="w-4 h-4" /> Smart Savings Simulator
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold">
            Solar Savings & ROI Calculator
          </h3>

          <div>
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span>Monthly Electricity Bill</span>
              <span className="text-[#176B45] font-bold">₹{monthlyBill.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min={1500}
              max={50000}
              step={500}
              value={monthlyBill}
              onChange={(e) => setMonthlyBill(Number(e.target.value))}
              className="w-full accent-[#176B45] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span>Available Shadow-Free Area (sq. ft.)</span>
              <span className="text-[#176B45] font-bold">{roofArea} sq. ft.</span>
            </div>
            <input
              type="range"
              min={200}
              max={5000}
              step={100}
              value={roofArea}
              onChange={(e) => setRoofArea(Number(e.target.value))}
              className="w-full accent-[#176B45] cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">System Architecture</label>
            <div className="grid grid-cols-3 gap-2">
              {["On-Grid", "Hybrid", "Off-Grid"].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSystemType(mode)}
                  className={`py-2.5 px-3 rounded-xl text-sm font-semibold border transition ${
                    systemType === mode
                      ? "bg-[#17251D] text-lime-400 border-[#17251D]"
                      : "bg-[#F5F8F5] text-[#17251D] border-black/15 hover:border-[#176B45]"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Output & Chart Bars */}
        <div className="flex-1 rounded-2xl bg-[#17251D] text-white p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xs text-white/60">Estimated System Size</div>
              <div className="text-2xl font-extrabold text-lime-400 mt-1">{estimatedKw} kW</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xs text-white/60">Est. Installation Cost</div>
              <div className="text-2xl font-extrabold mt-1">₹{estimatedCost.toLocaleString()}</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xs text-white/60">Monthly / Annual Savings</div>
              <div className="text-lg font-bold text-lime-400 mt-1">
                ₹{monthlySavings.toLocaleString()}/mo
              </div>
              <div className="text-xs text-white/70">₹{annualSavings.toLocaleString()}/yr</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xs text-white/60">Payback & CO₂ Impact</div>
              <div className="text-lg font-bold mt-1">{paybackYears} yrs</div>
              <div className="text-xs text-lime-400 flex items-center gap-1 mt-0.5">
                <Leaf className="w-3.5 h-3.5" /> {co2SavedTons}t CO₂/yr
              </div>
            </div>
          </div>

          {/* Animated Visual Bars */}
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>Monthly Bill Offset Index</span>
                <span className="text-lime-400 font-semibold">{savingsBarWidth}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-lime-400 transition-all duration-500"
                  style={{ width: `${savingsBarWidth}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>Capacity Scale</span>
                <span className="text-lime-300 font-semibold">{offsetBarWidth}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#45A66B] transition-all duration-500"
                  style={{ width: `${offsetBarWidth}%` }}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onNavigateContact}
            className="w-full py-3.5 px-5 rounded-xl bg-lime-400 hover:bg-lime-300 text-[#17251D] font-bold flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <Zap className="w-4 h-4" /> Book Engineering Site Survey <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}