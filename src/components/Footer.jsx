import { Sun, ArrowUpRight, Mail, Phone, MapPin, ShieldCheck } from "lucide-react";

export default function Footer({ setPage }) {
  const handleNav = (page) => {
    setPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#0B120E] border-t border-white/10 text-white overflow-hidden">
      {/* Top Subtle Lime Glow Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-lime-400/50 to-transparent" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-14 pb-8">
        {/* Top Conversion Banner */}
        <div className="mb-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#13261C] via-[#101F17] to-[#13261C] border border-lime-400/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="inline-block text-xs font-semibold tracking-wider uppercase text-lime-400 mb-2">
              Switch to Clean Power
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Ready to cut your electricity bills by up to 90%?
            </h3>
            <p className="text-sm text-white/65 mt-1">
              Get a customized solar engineering assessment and ROI estimate for your property.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleNav("contact")}
            className="shrink-0 inline-flex items-center gap-2 bg-lime-400 hover:bg-lime-300 text-[#0B120E] font-semibold text-sm px-6 py-3.5 rounded-xl transition-all cursor-pointer shadow-lg shadow-lime-400/10"
          >
            Book Free Consultation
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <div
              onClick={() => handleNav("home")}
              className="flex items-center gap-3 cursor-pointer w-fit"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#176B45] to-[#0E442B] border border-lime-400/30 flex items-center justify-center shadow-inner">
                <Sun className="w-5 h-5 text-lime-400" />
              </div>
              <div>
                <div className="font-bold text-lg tracking-wide text-white">
                  AETHER<span className="text-lime-400">SOLAR</span>
                </div>
                <div className="text-[11px] uppercase tracking-widest text-white/50">
                  Intelligent Energy
                </div>
              </div>
            </div>
            <p className="text-sm text-white/65 leading-relaxed">
              Next-gen monocrystalline solar panels, hybrid storage inverters, and AI-managed clean energy grids built for maximum efficiency.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-lime-400/90 bg-lime-400/10 border border-lime-400/20 px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-4 h-4" />
              <span>25-Year Linear Performance Warranty</span>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Explore
            </h4>
            <ul className="space-y-3 text-sm text-white/65">
              {[
                { label: "Home", id: "home" },
                { label: "Solar Products", id: "products" },
                { label: "Energy Services", id: "services" },
                { label: "Installation Projects", id: "projects" },
                { label: "Contact & Support", id: "contact" },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className="hover:text-lime-400 transition-colors cursor-pointer flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-lime-400/0 group-hover:bg-lime-400 transition-all" />
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Solutions */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Solutions
            </h4>
            <ul className="space-y-3 text-sm text-white/65">
              {[
                "Residential Rooftop Solar",
                "Commercial & Industrial Grids",
                "Hybrid Battery Storage",
                "On-Grid & Off-Grid Systems",
                "Smart Solar Monitoring",
              ].map((solution) => (
                <li key={solution}>
                  <button
                    type="button"
                    onClick={() => handleNav("services")}
                    className="hover:text-lime-400 transition-colors cursor-pointer text-left"
                  >
                    {solution}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-3.5 text-sm text-white/65">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-lime-400 shrink-0 mt-1" />
                <span>Tech Park, Sector 62, Noida, NCR — India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-lime-400 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-lime-400 transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-lime-400 shrink-0" />
                <a href="mailto:hello@aethersolar.in" className="hover:text-lime-400 transition-colors">
                  hello@aethersolar.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} AETHERSOLAR Energy Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => handleNav("contact")} className="hover:text-white transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <button type="button" onClick={() => handleNav("contact")} className="hover:text-white transition-colors cursor-pointer">
              Terms of Service
            </button>
            <span className="text-lime-400/80 font-medium">MNRE Approved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}