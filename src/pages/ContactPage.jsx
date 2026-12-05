import React, { useState } from "react";
import { Phone, Mail, MessageSquare, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    systemType: "Hybrid Solar + Battery",
    notes: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 grid lg:grid-cols-12 gap-10">
      <div className="lg:col-span-5 space-y-6">
        <span className="text-xs font-bold uppercase tracking-widest text-lime-400">
          Direct Engineering Desk
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">
          Start Your Solar Consultation
        </h1>
        <p className="text-white/75 text-sm leading-relaxed">
          Connect directly with our solar engineers for system sizing, inverter compatibility, and site feasibility.
        </p>

        <div className="space-y-3 text-sm">
          <a
            href="tel:+918005550199"
            className="flex items-center gap-3 p-4 rounded-2xl bg-[#101A14] border border-white/10 hover:border-lime-400/50"
          >
            <Phone className="w-5 h-5 text-lime-400" />
            <span>Call Engineering Line: +91 800 555 0199</span>
          </a>
          <a
            href="https://wa.me/918005550199"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 p-4 rounded-2xl bg-[#101A14] border border-white/10 hover:border-lime-400/50"
          >
            <MessageSquare className="w-5 h-5 text-lime-400" />
            <span>WhatsApp Instant Consultation</span>
          </a>
          <a
            href="mailto:hello@aethersolar.example"
            className="flex items-center gap-3 p-4 rounded-2xl bg-[#101A14] border border-white/10 hover:border-lime-400/50"
          >
            <Mail className="w-5 h-5 text-lime-400" />
            <span>hello@aethersolar.example</span>
          </a>
        </div>
      </div>

      <div className="lg:col-span-7 rounded-3xl bg-[#101A14] border border-white/10 p-6 sm:p-10">
        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <CheckCircle2 className="w-14 h-14 text-lime-400 mx-auto" />
            <h2 className="text-2xl font-extrabold">Consultation Request Logged</h2>
            <p className="text-sm text-white/75 max-w-md mx-auto">
              Thanks, {form.name || "there"}. An application engineer will follow up regarding your{" "}
              <span className="text-lime-400">{form.systemType}</span> inquiry.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="px-5 py-2.5 rounded-xl bg-lime-400 text-[#17251D] font-bold text-sm cursor-pointer"
            >
              Send Another Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-white/70 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-[#17251D] border border-white/15 text-sm text-white focus:outline-none focus:border-lime-400"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-white/70 mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 ..."
                  className="w-full px-4 py-3 rounded-xl bg-[#17251D] border border-white/15 text-sm text-white focus:outline-none focus:border-lime-400"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-white/70 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@domain.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#17251D] border border-white/15 text-sm text-white focus:outline-none focus:border-lime-400"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-white/70 mb-1.5">
                  System Requirement
                </label>
                <select
                  value={form.systemType}
                  onChange={(e) => setForm({ ...form, systemType: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#17251D] border border-white/15 text-sm text-white focus:outline-none focus:border-lime-400"
                >
                  <option>Hybrid Solar + Battery</option>
                  <option>On-Grid Rooftop System</option>
                  <option>Off-Grid Microgrid</option>
                  <option>Commercial / Industrial EPC</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-white/70 mb-1.5">
                Site Details & Monthly Load
              </label>
              <textarea
                rows={4}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Share roof type, approximate monthly bill, or backup goals..."
                className="w-full px-4 py-3 rounded-xl bg-[#17251D] border border-white/15 text-sm text-white focus:outline-none focus:border-lime-400"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-[#17251D] font-bold text-sm transition cursor-pointer"
            >
              Submit Consultation Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}