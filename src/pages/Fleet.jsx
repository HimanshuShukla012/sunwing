import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Users,
  Gauge,
  MapPin,
  CheckCircle,
} from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import { fleetTypes } from "../data/content";

const charterServices = [
  {
    title: "Private Plane Charter",
    description:
      "On-demand business and VIP charter flights connecting Patna with key destinations across Bihar and Eastern India. Experienced pilots, transparent pricing, and 24/7 availability.",
    features: [
      "Certified DGCA-licensed pilots",
      "24/7 booking availability",
      "Custom routing on demand",
      "Corporate & VIP configurations",
    ],
  },
  {
    title: "Helicopter Charter",
    description:
      "Flexible helicopter charters for business travel, pilgrimages, sightseeing, and VIP movements. Access to remote helipads and destinations unreachable by fixed-wing aircraft.",
    features: [
      "Access to remote helipads",
      "Flexible scheduling",
      "Pilgrimage & tourism routes",
      "Corporate & VIP movements",
    ],
  },
  {
    title: "Air Ambulance",
    description:
      "Rapid medical evacuation with trained medical crew onboard. Round-the-clock readiness for emergency hospital transfers across Bihar and neighboring states.",
    features: [
      "Medical crew onboard",
      "Round-the-clock readiness",
      "Hospital coordination",
      "Rapid response deployment",
    ],
  },
  {
    title: "Event & Wedding Charters",
    description:
      "Bespoke helicopter packages for weddings, ceremonies, and corporate events — including aerial flower drops, VIP arrivals, and custom event coordination.",
    features: [
      "Aerial flower drop service",
      "VIP arrival coordination",
      "Custom event packages",
      "Media & photography support",
    ],
  },
];

const operationalHighlights = [
  {
    label: "Base of Operations",
    value: "Patna, Bihar",
    sub: "Patna Airport (PAT) & regional helipads",
  },
  {
    label: "Service Radius",
    value: "Pan-India",
    sub: "Bihar, Eastern India & beyond",
  },
  {
    label: "Booking",
    value: "On-Demand",
    sub: "No fixed schedules — full flexibility",
  },
  {
    label: "Availability",
    value: "24 / 7",
    sub: "Round-the-clock operational readiness",
  },
];

function Fleet() {
  return (
    <main className="bg-navy-950 pt-28">
      {/* Page Header */}
      <section className="relative py-24 overflow-hidden border-b border-gold/10">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-gold/4 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                Aircraft & Capabilities
              </span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl font-light text-white leading-none mb-6">
              Our Fleet &<br />
              <span className="gold-text italic">Charter Services</span>
            </h1>
            <p className="text-white/40 text-lg font-body max-w-xl leading-relaxed">
              Modern, well-maintained aircraft and helicopters operated by
              DGCA-certified pilots — delivering safe, reliable, and flexible
              air charter services across Bihar and India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Fleet Disclaimer */}
      <section className="relative py-12 bg-navy-900 border-b border-gold/10 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection direction="fade">
            <div className="glass gold-border rounded-sm px-8 py-6 flex items-start gap-4">
              <div className="w-1 h-12 bg-gold/40 shrink-0 rounded-full mt-1" />
              <div>
                <p className="text-white/60 text-sm font-body leading-relaxed">
                  <span className="text-gold/80 font-medium">Note: </span>
                  Sunwing Air Services operates an on-demand charter model,
                  utilising owned and leased aircraft sourced to meet each
                  client's specific requirements. The fleet types listed below
                  represent the categories of aircraft available through our
                  network. Exact aircraft models, registration details, and
                  specifications are provided at the time of booking
                  confirmation.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Fleet Types */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/4 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection className="mb-20">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                Available Aircraft
              </span>
            </div>
            <h2 className="font-display text-5xl font-light text-white">
              Fleet{" "}
              <span className="gold-text italic">Categories</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {fleetTypes.map((fleet, index) => (
              <AnimatedSection key={fleet.category} delay={index * 0.12}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="group glass gold-border rounded-sm overflow-hidden"
                >
                  {/* Top accent */}
                  <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

                  {/* Aircraft visual placeholder */}
                  <div className="relative h-48 bg-navy-800 overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 bg-grid opacity-20" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />

                    {/* Decorative aircraft silhouette */}
                    <div className="relative z-10 flex flex-col items-center gap-3">
                      <motion.div
                        animate={{ x: ["-5px", "5px", "-5px"] }}
                        transition={{
                          repeat: Infinity,
                          duration: 4,
                          ease: "easeInOut",
                        }}
                      >
                        <svg
                          viewBox="0 0 120 60"
                          className="w-32 h-16 fill-gold/20 stroke-gold/40"
                          strokeWidth="1"
                        >
                          {fleet.category.includes("Helicopter") ? (
                            // Helicopter silhouette
                            <g>
                              <ellipse cx="55" cy="35" rx="22" ry="8" />
                              <rect x="75" y="32" width="30" height="4" rx="2" />
                              <rect x="20" y="32" width="15" height="4" rx="2" />
                              <line x1="55" y1="27" x2="55" y2="15" strokeWidth="2" />
                              <ellipse cx="55" cy="13" rx="25" ry="3" />
                              <line x1="95" y1="34" x2="100" y2="25" strokeWidth="1.5" />
                              <line x1="100" y1="25" x2="105" y2="30" strokeWidth="1.5" />
                            </g>
                          ) : (
                            // Fixed-wing silhouette
                            <g>
                              <ellipse cx="60" cy="32" rx="35" ry="7" />
                              <path d="M45 32 L20 45 L25 45 L50 35" />
                              <path d="M75 32 L100 45 L95 45 L70 35" />
                              <path d="M85 32 L95 38 L92 38 L83 34" />
                              <path d="M35 32 L25 38 L28 38 L37 34" />
                            </g>
                          )}
                        </svg>
                      </motion.div>
                      <span className="text-gold/30 text-xs tracking-widest uppercase font-body">
                        {fleet.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-8">
                    {/* Header */}
                    <div className="mb-6">
                      <h3 className="font-display text-2xl text-white font-light mb-1">
                        {fleet.category}
                      </h3>
                      <p className="text-gold/60 text-sm font-body italic">
                        e.g. {fleet.example}
                      </p>
                    </div>

                    {/* Specs */}
                    <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-navy-800/50 rounded-sm border border-gold/10">
                      <div className="flex flex-col items-center text-center gap-1">
                        <Users size={14} className="text-gold/50" />
                        <span className="text-white/70 text-xs font-body">
                          {fleet.capacity}
                        </span>
                        <span className="text-white/30 text-[10px] uppercase tracking-widest font-body">
                          Capacity
                        </span>
                      </div>
                      <div className="flex flex-col items-center text-center gap-1 border-x border-gold/10">
                        <Gauge size={14} className="text-gold/50" />
                        <span className="text-white/70 text-xs font-body">
                          {fleet.range}
                        </span>
                        <span className="text-white/30 text-[10px] uppercase tracking-widest font-body">
                          Range
                        </span>
                      </div>
                      <div className="flex flex-col items-center text-center gap-1">
                        <MapPin size={14} className="text-gold/50" />
                        <span className="text-white/70 text-xs font-body text-center leading-tight">
                          On-Demand
                        </span>
                        <span className="text-white/30 text-[10px] uppercase tracking-widest font-body">
                          Routing
                        </span>
                      </div>
                    </div>

                    {/* Use case */}
                    <p className="text-white/40 text-sm font-body leading-relaxed mb-6">
                      <span className="text-gold/60 font-medium">
                        Ideal for:{" "}
                      </span>
                      {fleet.use}
                    </p>

                    {/* Safety note */}
                    <div className="flex items-center gap-2 pt-4 border-t border-gold/10">
                      <CheckCircle size={13} className="text-gold/50 shrink-0" />
                      <span className="text-white/30 text-xs font-body">
                        All aircraft maintained to DGCA airworthiness standards
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Charter Services */}
      <section className="relative py-32 bg-navy-900 overflow-hidden border-y border-gold/10">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/4 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection className="mb-20">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                Charter Offerings
              </span>
            </div>
            <h2 className="font-display text-5xl font-light text-white">
              How We{" "}
              <span className="gold-text italic">Serve You</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {charterServices.map((service, i) => (
              <AnimatedSection key={service.title} delay={i * 0.1}>
                <div className="group p-10 border border-gold/10 hover:border-gold/30 rounded-sm transition-all duration-300 h-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">
                    <div className="w-8 h-px bg-gold/40 mb-6 group-hover:w-16 transition-all duration-500" />
                    <h3 className="font-display text-2xl text-white font-light mb-4">
                      {service.title}
                    </h3>
                    <p className="text-white/50 text-sm font-body leading-relaxed mb-8">
                      {service.description}
                    </p>
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-3 text-white/40 text-sm font-body"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-gold/50 shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Operational Highlights */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                Operations
              </span>
              <div className="h-px w-10 bg-gold/60" />
            </div>
            <h2 className="font-display text-5xl font-light text-white">
              Operational{" "}
              <span className="gold-text italic">Footprint</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {operationalHighlights.map((item, i) => (
              <AnimatedSection key={item.label} delay={i * 0.12}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="glass gold-border rounded-sm p-8 text-center relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-b from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">
                    <div className="font-display text-3xl text-gold font-light mb-2">
                      {item.value}
                    </div>
                    <div className="text-white/70 text-sm font-body mb-1">
                      {item.label}
                    </div>
                    <div className="text-white/30 text-xs font-body leading-relaxed">
                      {item.sub}
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          {/* Pricing note */}
          <AnimatedSection className="mt-16">
            <div className="glass gold-border rounded-sm p-10 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
              <p className="text-gold/60 font-display text-xl italic mb-3">
                Pricing starts from ₹1.25 lakh for short helicopter flights
              </p>
              <p className="text-white/40 text-sm font-body leading-relaxed max-w-2xl mx-auto">
                All charter pricing is customised based on aircraft type,
                route, duration, and service requirements. Contact our team
                for a bespoke quote tailored to your exact needs.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 bg-navy-900 border-t border-gold/10 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] bg-gold/5 rounded-full blur-3xl" />

        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="font-display text-4xl md:text-5xl font-light text-white mb-6">
              Ready to Take
              <br />
              <span className="gold-text italic">to the Skies?</span>
            </h2>
            <p className="text-white/40 text-base font-body leading-relaxed mb-10">
              Tell us your destination, your date, and your requirements —
              and we'll handle everything else. Fast quotes, transparent
              pricing, and safe flights guaranteed.
            </p>
            <div className="flex flex-wrap justify-center gap-5">
              <Link
                to="/contact"
                className="group flex items-center gap-3 px-8 py-4 bg-gold text-navy-950 text-sm tracking-widest uppercase font-body font-medium hover:bg-gold-light transition-all duration-300"
              >
                Request a Quote
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </Link>
              <Link
                to="/safety"
                className="flex items-center gap-3 px-8 py-4 border border-white/20 text-white/60 text-sm tracking-widest uppercase font-body hover:border-gold/40 hover:text-white transition-all duration-300"
              >
                Our Safety Standards
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}

export default Fleet;