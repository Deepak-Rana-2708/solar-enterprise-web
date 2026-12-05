import React, { useState } from "react";
import { Sun, Zap, BatteryCharging, Home } from "lucide-react";

const NODES = [
  {
    id: "sun",
    label: "1. Solar Photons",
    detail: "N-Type cells capture sunlight and generate clean DC power.",
    icon: Sun,
  },
  {
    id: "inverter",
    label: "2. Smart Inverter",
    detail: "Converts DC to synchronized AC with MPPT optimization.",
    icon: Zap,
  },
  {
    id: "battery",
    label: "3. LFP Storage",
    detail: "Stores surplus energy for night use and instant backup.",
    icon: BatteryCharging,
  },
  {
    id: "load",
    label: "4. Smart Load & Grid",
    detail: "Powers property appliances and exports excess to the grid.",
    icon: Home,
  },
];

export default function SolarFlowDiagram() {
  const [activeNode, setActiveNode] = useState(NODES[0]);

  return (
    <div className="rounded-3xl bg-[#101A14] border border-lime-400/25 p-6 sm:p-8 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-lime-400">
            Live Energy Telemetry Simulation
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
            Sunlight-to-Grid Conversion Flow
          </h3>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-[#176B45]/40 text-lime-300 border border-lime-400/30">
          Click any stage to inspect
        </span>
      </div>

      {/* Animated SVG Flow Path */}
      <svg viewBox="0 0 800 110" className="w-full h-20 sm:h-24 mb-6">
        <line
          x1="90"
          y1="55"
          x2="710"
          y2="55"
          stroke="#176B45"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <line
          x1="90"
          y1="55"
          x2="710"
          y2="55"
          stroke="#A3E635"
          strokeWidth="4"
          strokeLinecap="round"
          className="energy-line"
        />
        {[90, 296, 503, 710].map((cx, idx) => (
          <circle
            key={idx}
            cx={cx}
            cy="55"
            r="12"
            fill={activeNode.id === NODES[idx].id ? "#A3E635" : "#176B45"}
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
        ))}
      </svg>

      {/* Stage Selector Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {NODES.map((node) => {
          const Icon = node.icon;
          const selected = activeNode.id === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveNode(node)}
              className={`text-left p-4 rounded-2xl border transition-all ${
                selected
                  ? "bg-[#176B45]/45 border-lime-400 text-white"
                  : "bg-[#17251D] border-white/10 text-white/75 hover:border-lime-400/40"
              }`}
            >
              <Icon className="w-5 h-5 text-lime-400 mb-2" />
              <div className="font-semibold text-sm">{node.label}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 p-4 rounded-2xl bg-[#17251D] border border-white/10 text-sm text-white/85">
        <strong className="text-lime-400">{activeNode.label}:</strong> {activeNode.detail}
      </div>
    </div>
  );
}