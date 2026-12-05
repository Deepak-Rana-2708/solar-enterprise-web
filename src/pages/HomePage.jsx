import React, { useEffect, useState } from "react";
import { ArrowRight, Cpu, ShieldCheck, Star } from "lucide-react";
import {
  HERO_BG_IMAGE,
  STATS,
  PRODUCTS,
  SERVICES,
  PROJECTS,
  TESTIMONIALS,
} from "../data/solarTechData";
import SolarFlowDiagram from "../components/SolarFlowDiagram";
import InteractiveCalculator from "../components/InteractiveCalculator";

export default function HomePage({ setPage }) {
  const [counts, setCounts] = useState(STATS.map(() => 0));

  useEffect(() => {
    const duration = 900;
    const start = performance.now();
    let frame;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      setCounts(STATS.map((s) => Math.round(s.target * progress)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const go = (targetPage) => {
    setPage(targetPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-24 pb-20">
      {/* 1. Hero Section with Background Image */}
      <section className="relative min-h-[82vh] flex items-center overflow-hidden">
        <img
          src={HERO_BG_IMAGE}
          alt="Futuristic architectural solar panels"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#17251D] via-[#17251D]/85 to-[#176B45]/45" />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 py-20 w-full">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#176B45]/60 border border-lime-400/40 text-lime-300 text-xs font-bold uppercase tracking-widest">
              <Cpu className="w-3.5 h-3.5" /> Autonomous Solar & Grid Intelligence
            </span>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]">
              The Future of Energy Starts With Solar.
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl leading-relaxed">
              Intelligent solar solutions for a cleaner, more sustainable tomorrow.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => go("products")}
                className="px-7 py-4 rounded-xl bg-lime-400 hover:bg-lime-300 text-[#17251D] font-bold flex items-center gap-2 transition cursor-pointer"
              >
                Explore Solar Technology <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#calculator"
                className="px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/25 text-white font-bold transition"
              >
                Calculate Your Savings
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Animated Statistics */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 -mt-12 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-[#101A14] border border-lime-400/20 p-6"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-lime-400">
                {stat.prefix}
                {counts[i].toLocaleString()}
                {stat.suffix}
              </div>
              <div className="text-sm text-white/75 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Interactive Solar Solutions */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-lime-400">
              Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
              Adaptive Energy Architectures
            </h2>
          </div>
          <button
            type="button"
            onClick={() => go("services")}
            className="text-sm font-bold text-lime-400 hover:underline cursor-pointer"
          >
            View All 7 Services →
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.slice(0, 6).map((srv) => (
            <div
              key={srv.id}
              onClick={() => go("services")}
              className="group rounded-2xl overflow-hidden bg-[#101A14] border border-white/10 hover:border-lime-400/50 transition cursor-pointer"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src={srv.image}
                  alt={srv.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold text-lime-400 uppercase">{srv.tag}</span>
                <h3 className="text-xl font-bold mt-1">{srv.title}</h3>
                <p className="text-sm text-white/70 mt-2">{srv.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Solar Products Showcase */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-lime-400">
              Hardware Lineup
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
              High-Efficiency Solar Hardware
            </h2>
          </div>
          <button
            type="button"
            onClick={() => go("products")}
            className="text-sm font-bold text-lime-400 hover:underline cursor-pointer"
          >
            Full Product Specs →
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-[#101A14] border border-white/10 overflow-hidden flex flex-col"
            >
              <img src={item.image} alt={item.name} className="h-48 w-full object-cover" />
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold text-lime-400">
                    <span>{item.category}</span>
                    <span>Eff: {item.efficiency}</span>
                  </div>
                  <h3 className="text-lg font-bold mt-1">{item.name}</h3>
                  <p className="text-xs text-white/70 mt-2">{item.specs}</p>
                </div>
                <button
                  type="button"
                  onClick={() => go("products")}
                  className="w-full py-2.5 rounded-xl bg-[#176B45] hover:bg-lime-400 hover:text-[#17251D] text-white text-sm font-bold transition cursor-pointer"
                >
                  Inspect Specifications
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5 & 6. Smart Energy Management + How Solar Works */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-lime-400">
            Smart Energy Management
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Real-Time Power Routing & Storage
          </h2>
          <p className="text-white/75 text-sm leading-relaxed">
            Our hybrid architecture monitors generation, battery state-of-charge, and tariff windows automatically—prioritizing self-consumption and peak-hour grid discharge.
          </p>
          <div className="flex items-center gap-2 text-xs text-lime-300 font-semibold pt-1">
            <ShieldCheck className="w-4 h-4 text-lime-400" /> Automated fault isolation & 24/7 telemetry
          </div>
        </div>
        <div className="lg:col-span-7">
          <SolarFlowDiagram />
        </div>
      </section>

      {/* 7. Solar Savings Calculator */}
      <section id="calculator" className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <InteractiveCalculator onNavigateContact={() => go("contact")} />
      </section>

      {/* 8. Installation Portfolio */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-lime-400">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
              Featured Deployments
            </h2>
          </div>
          <button
            type="button"
            onClick={() => go("projects")}
            className="text-sm font-bold text-lime-400 hover:underline cursor-pointer"
          >
            All Case Studies →
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PROJECTS.map((proj) => (
            <div key={proj.title} className="rounded-2xl overflow-hidden bg-[#101A14] border border-white/10">
              <img src={proj.image} alt={proj.title} className="h-48 w-full object-cover" />
              <div className="p-6 space-y-2">
                <div className="text-xs font-bold text-lime-400">{proj.capacity}</div>
                <h3 className="text-lg font-bold">{proj.title}</h3>
                <p className="text-xs text-white/60">{proj.location} • {proj.yield}</p>
                <p className="text-sm text-white/75 pt-1">{proj.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Customer Testimonials */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-lime-400">
            Verified Impact
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
            Trusted By Operators & Homeowners
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="rounded-2xl bg-[#101A14] border border-white/10 p-6 space-y-4">
              <div className="flex gap-1 text-lime-400">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-white/80 leading-relaxed">"{t.quote}"</p>
              <div>
                <div className="font-bold text-sm">{t.name}</div>
                <div className="text-xs text-white/60">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Contact & Consultation CTA */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#176B45] to-[#101A14] border border-lime-400/30 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-4xl font-extrabold">
              Ready to Deploy Intelligent Solar?
            </h2>
            <p className="text-white/80 text-sm sm:text-base mt-2 max-w-xl">
              Request a custom engineering proposal, load audit, or battery sizing consultation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => go("contact")}
            className="px-7 py-4 rounded-xl bg-lime-400 hover:bg-lime-300 text-[#17251D] font-bold shrink-0 cursor-pointer"
          >
            Request Consultation
          </button>
        </div>
      </section>
    </div>
  );
}