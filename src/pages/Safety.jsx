import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Shield,
  AlertTriangle,
  BookOpen,
  ClipboardCheck,
  RefreshCw,
  Users,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";

const safetyPillars = [
  {
    icon: Shield,
    title: "Regulatory Compliance",
    description:
      "We operate in strict compliance with the Directorate General of Civil Aviation (DGCA) regulations, the Airports Authority of India (AAI) guidelines, IATA ground operations manuals, and all applicable national and international aviation safety standards.",
    points: [
      "DGCA regulatory framework adherence",
      "IATA ground operations manuals",
      "AAI airport guidelines compliance",
      "International aviation safety standards",
    ],
  },
  {
    icon: BookOpen,
    title: "Standard Operating Procedures",
    description:
      "Every service we deliver is governed by detailed, regularly reviewed SOPs — ensuring consistency, predictability, and safety in every operational scenario, including during irregular and emergency situations.",
    points: [
      "Detailed SOPs for every service line",
      "Regular review and update cycles",
      "Emergency scenario coverage",
      "Consistency across all touchpoints",
    ],
  },
  {
    icon: Users,
    title: "Safety Training Programs",
    description:
      "All personnel — from passenger service agents to ramp operators — undergo comprehensive safety induction training followed by periodic refresher courses covering all critical safety domains.",
    points: [
      "Comprehensive safety induction",
      "Periodic refresher training",
      "Hazard identification protocols",
      "Emergency response readiness",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Incident Reporting & Learning",
    description:
      "We operate a proactive safety reporting culture where near-misses, hazards, and incidents are reported, investigated, and used as learning opportunities — because transparent reporting is the cornerstone of a genuinely safe operation.",
    points: [
      "Proactive near-miss reporting",
      "Root cause analysis",
      "Learning-driven culture",
      "Transparent incident investigation",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Continuous Safety Audits",
    description:
      "Our operations are subject to regular internal safety audits and are prepared for regulatory inspections at all times. We welcome external audits as an opportunity to validate and strengthen our safety posture.",
    points: [
      "Regular internal safety audits",
      "Regulatory inspection readiness",
      "External audit participation",
      "Continuous safety posture improvement",
    ],
  },
  {
    icon: RefreshCw,
    title: "Continuous Improvement",
    description:
      "Safety at Sunwing is not a static achievement — it is a dynamic, evolving commitment. We benchmark against global best practices and continuously refine our safety systems to stay ahead of emerging risks.",
    points: [
      "Global best practice benchmarking",
      "Dynamic safety system evolution",
      "Emerging risk identification",
      "Proactive safety innovation",
    ],
  },
];

const complianceFramework = [
  {
    authority: "DGCA",
    fullName: "Directorate General of Civil Aviation",
    scope: "Primary civil aviation regulator — all ground operations and service delivery standards",
    status: "Compliant",
  },
  {
    authority: "IATA",
    fullName: "International Air Transport Association",
    scope: "Cargo handling, dangerous goods management, and ground operations procedures",
    status: "Aligned",
  },
  {
    authority: "MCA",
    fullName: "Ministry of Corporate Affairs",
    scope: "Statutory filing, corporate governance, and reporting requirements",
    status: "Compliant",
  },
  {
    authority: "CISF",
    fullName: "Central Industrial Security Force",
    scope: "Airport security clearances, personnel background checks, and security training",
    status: "Cleared",
  },
  {
    authority: "AAI",
    fullName: "Airports Authority of India",
    scope: "Airport operations guidelines, slot coordination, and infrastructure compliance",
    status: "Aligned",
  },
  {
    authority: "Customs",
    fullName: "India Customs",
    scope: "Cargo and freight documentation, declarations, and import/export compliance",
    status: "Compliant",
  },
];

function Safety() {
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
                Our Commitment
              </span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl font-light text-white leading-none mb-6">
              Safety Is Our
              <br />
              <span className="gold-text italic">Culture</span>
            </h1>
            <p className="text-white/40 text-lg font-body max-w-xl leading-relaxed">
              Not a department. Not a checklist. Safety permeates every layer
              of our organisation — from the boardroom to the ramp, every
              Sunwing team member is trained, empowered, and expected to place
              safety at the centre of every decision.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Safety Statement Banner */}
      <section className="relative py-20 bg-navy-900 border-b border-gold/10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-gold/5 rounded-full blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <AnimatedSection>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-16 bg-gold/40" />
              <Shield size={24} className="text-gold/60" />
              <div className="h-px w-16 bg-gold/40" />
            </div>
            <blockquote className="font-display text-3xl md:text-4xl text-white/80 font-light italic leading-relaxed mb-8">
              "Safety supersedes all commercial considerations. Every operation
              we undertake is governed by an uncompromising commitment to the
              protection of aircraft, personnel, cargo, and passengers."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="h-px w-8 bg-gold/40" />
              <span className="text-gold/60 text-xs tracking-[0.3em] uppercase font-body">
                Sunwing Air Services — Safety Philosophy
              </span>
              <div className="h-px w-8 bg-gold/40" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Six Safety Pillars */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/4 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection className="mb-20">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                Our Safety Framework
              </span>
            </div>
            <h2 className="font-display text-5xl font-light text-white">
              Six Pillars of
              <br />
              <span className="gold-text italic">Operational Safety</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {safetyPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <AnimatedSection key={pillar.title} delay={index * 0.1}>
                  <div className="group glass gold-border rounded-sm p-10 h-full relative overflow-hidden">
                    {/* Hover glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Top accent line */}
                    <div className="absolute top-0 left-0 w-0 h-px bg-gold/60 group-hover:w-full transition-all duration-700" />

                    <div className="relative z-10">
                      {/* Icon & Title */}
                      <div className="flex items-start gap-5 mb-6">
                        <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                          <div className="absolute inset-0 rounded-full bg-gold/10 group-hover:bg-gold/20 transition-colors duration-300" />
                          <Icon
                            size={22}
                            className="text-gold relative z-10"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body block mb-1">
                            Safety Pillar {String(index + 1).padStart(2, "0")}
                          </span>
                          <h3 className="font-display text-2xl text-white font-light">
                            {pillar.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-white/50 text-sm font-body leading-relaxed mb-8">
                        {pillar.description}
                      </p>

                      {/* Points */}
                      <ul className="space-y-3">
                        {pillar.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-center gap-3 text-white/40 text-sm font-body"
                          >
                            <CheckCircle
                              size={14}
                              className="text-gold/50 shrink-0 group-hover:text-gold/70 transition-colors duration-300"
                            />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compliance Framework */}
      <section className="relative py-32 bg-navy-900 overflow-hidden border-y border-gold/10">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/4 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                Regulatory Alignment
              </span>
            </div>
            <h2 className="font-display text-5xl font-light text-white">
              Compliance{" "}
              <span className="gold-text italic">Framework</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection>
            <div className="glass gold-border rounded-sm overflow-hidden">
              <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

              {/* Table Header */}
              <div className="grid grid-cols-12 px-8 py-4 border-b border-gold/10">
                <div className="col-span-2">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body">
                    Authority
                  </span>
                </div>
                <div className="col-span-4">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body">
                    Full Name
                  </span>
                </div>
                <div className="col-span-4 hidden md:block">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body">
                    Scope
                  </span>
                </div>
                <div className="col-span-2 md:col-span-2 text-right">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body">
                    Status
                  </span>
                </div>
              </div>

              {/* Table Rows */}
              <div className="divide-y divide-gold/10">
                {complianceFramework.map((item, i) => (
                  <motion.div
                    key={item.authority}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="grid grid-cols-12 px-8 py-6 hover:bg-gold/3 transition-colors duration-300 items-center"
                  >
                    <div className="col-span-2">
                      <span className="font-display text-2xl text-gold font-light">
                        {item.authority}
                      </span>
                    </div>
                    <div className="col-span-4">
                      <span className="text-white/60 text-sm font-body">
                        {item.fullName}
                      </span>
                    </div>
                    <div className="col-span-4 hidden md:block">
                      <span className="text-white/30 text-xs font-body leading-relaxed">
                        {item.scope}
                      </span>
                    </div>
                    <div className="col-span-6 md:col-span-2 flex justify-end">
                      <span className="px-3 py-1 text-[10px] tracking-widest uppercase border border-gold/30 text-gold/70 font-body rounded-sm">
                        {item.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Training Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/4 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <AnimatedSection direction="left">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-10 bg-gold/60" />
                <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                  Personnel Readiness
                </span>
              </div>
              <h2 className="font-display text-5xl font-light text-white leading-tight mb-8">
                Training That
                <br />
                <span className="gold-text italic">Never Stops</span>
              </h2>
              <p className="text-white/50 text-base font-body leading-relaxed mb-6">
                Every Sunwing team member — from frontline ramp agents to
                senior operations managers — undergoes a rigorous, multi-phase
                training programme aligned with IATA standards, DGCA
                requirements, and best practices from leading global ground
                handlers.
              </p>
              <p className="text-white/40 text-sm font-body leading-relaxed mb-10">
                Training is not a one-time induction — it is a continuous
                journey. Refresher courses, emergency drills, and competency
                assessments ensure our people remain at the frontier of
                professional excellence, always.
              </p>

              <div className="space-y-4">
                {[
                  "Hazard identification and risk assessment",
                  "Emergency response and evacuation procedures",
                  "Fire safety and dangerous goods awareness",
                  "Personal protective equipment (PPE) usage",
                  "Passenger handling and PRM assistance",
                  "Cargo handling and documentation compliance",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={15} className="text-gold/60 shrink-0" />
                    <span className="text-white/50 text-sm font-body">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Right — visual stats */}
            <AnimatedSection direction="right">
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    value: "100%",
                    label: "Personnel Trained",
                    sub: "Before deployment",
                  },
                  {
                    value: "IATA",
                    label: "Training Standard",
                    sub: "Internationally aligned",
                  },
                  {
                    value: "Zero",
                    label: "Tolerance Policy",
                    sub: "On safety violations",
                  },
                  {
                    value: "24/7",
                    label: "Safety Readiness",
                    sub: "Round-the-clock",
                  },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="glass gold-border rounded-sm p-8 flex flex-col gap-2"
                  >
                    <span className="font-display text-4xl text-gold font-light">
                      {stat.value}
                    </span>
                    <span className="text-white/70 text-sm font-body">
                      {stat.label}
                    </span>
                    <span className="text-white/30 text-xs font-body">
                      {stat.sub}
                    </span>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 bg-navy-900 border-t border-gold/10 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] bg-gold/5 rounded-full blur-3xl" />

        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="font-display text-4xl md:text-5xl font-light text-white mb-6">
              Safety You Can
              <br />
              <span className="gold-text italic">Trust Completely</span>
            </h2>
            <p className="text-white/40 text-base font-body leading-relaxed mb-10">
              Partner with a ground handler that treats safety not as a
              compliance obligation but as a core identity. Every flight,
              every cargo consignment, every passenger — protected by the
              Sunwing safety culture.
            </p>
            <div className="flex flex-wrap justify-center gap-5">
              <Link
                to="/contact"
                className="group flex items-center gap-3 px-8 py-4 bg-gold text-navy-950 text-sm tracking-widest uppercase font-body font-medium hover:bg-gold-light transition-all duration-300"
              >
                Partner With Us
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </Link>
              <Link
                to="/services"
                className="flex items-center gap-3 px-8 py-4 border border-white/20 text-white/60 text-sm tracking-widest uppercase font-body hover:border-gold/40 hover:text-white transition-all duration-300"
              >
                Our Services
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}

export default Safety;