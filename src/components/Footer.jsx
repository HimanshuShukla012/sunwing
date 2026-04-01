import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Plane, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Our Services", path: "/services" },
  { label: "Fleet", path: "/fleet" },
  { label: "Safety", path: "/safety" },
  { label: "Contact", path: "/contact" },
];

const serviceLinks = [
  "Ground Handling",
  "Air Cargo Services",
  "Passenger Facilitation",
  "Airline Representation",
  "Cargo Forwarding",
  "Airport Support",
];

function Footer() {
  return (
    <footer className="relative bg-navy-950 border-t border-gold/10 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      {/* Gold glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-gold/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 group mb-6">
              <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center">
                <Plane size={18} className="text-gold -rotate-45" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold tracking-widest text-white">
                  SUNWING
                </span>
                <span className="text-[10px] tracking-[0.3em] text-gold/70 uppercase">
                  Air Services
                </span>
              </div>
            </Link>

            <p className="text-white/50 text-sm leading-relaxed mb-6 font-body">
              Professionally managed aviation services company — delivering
              precision, safety, and excellence at every altitude across
              India's expanding civil aviation sector.
            </p>

            <p className="font-display text-gold/80 text-lg italic">
              "Precision on the Ground. Excellence in the Air."
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-gold/70 font-body mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-white/50 hover:text-white text-sm font-body tracking-wide transition-colors duration-300 group"
                  >
                    <ArrowUpRight
                      size={12}
                      className="text-gold/0 group-hover:text-gold/70 transition-colors duration-300"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-gold/70 font-body mb-6">
              Our Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="flex items-center gap-2 text-white/50 hover:text-white text-sm font-body tracking-wide transition-colors duration-300 group"
                  >
                    <ArrowUpRight
                      size={12}
                      className="text-gold/0 group-hover:text-gold/70 transition-colors duration-300"
                    />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-gold/70 font-body mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-gold/60 mt-0.5 shrink-0" />
                <span className="text-white/50 text-sm font-body leading-relaxed">
                  Gandhi Nagar, Ashiana, Patna — 800025, Bihar, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-gold/60 shrink-0" />
                <a
                  href="mailto:sunwingair@gmail.com"
                  className="text-white/50 hover:text-gold text-sm font-body transition-colors duration-300"
                >
                  sunwingair@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-gold/60 shrink-0" />
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="text-white/50 hover:text-gold text-sm font-body transition-colors duration-300"
                >
                  +91 XXXXX XXXXX
                </a>
              </li>
            </ul>

            {/* Compliance Badges */}
            <div className="mt-8 flex flex-wrap gap-2">
              {["DGCA Compliant", "IATA Aligned", "MCA Registered"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="px-3 py-1 text-[10px] tracking-widest uppercase border border-gold/20 text-gold/60 font-body rounded-sm"
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs font-body tracking-wide text-center md:text-left">
            © {new Date().getFullYear()} Sunwing Air Services Private Limited.
            All Rights Reserved. Registered in India under the Companies Act.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-white/20 text-xs font-body">
              CIN: U01100BR2018PTC038937
            </span>
            <span className="text-white/20 text-xs font-body">
              GSTIN: 10AAHCK2259B1Z5
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;