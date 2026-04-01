import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Calendar, Award, Target } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import { values } from "../data/content";

const timeline = [
  {
    year: "2018",
    title: "Incorporation",
    description:
      "Sunwing Air Services Pvt. Ltd. incorporated on 13 August 2018 under the Companies Act of India, registered in Bihar with CIN U01100BR2018PTC038937.",
  },
  {
    year: "2021",
    title: "GST Registration",
    description:
      "Obtained GSTIN 10AAHCK2259B1Z5 on 17 November 2021, formalising the company's service operations and tax compliance framework.",
  },
  {
    year: "2023",
    title: "Annual Compliance",
    description:
      "Annual General Meeting held and accounts filed for FY 2022–23, reflecting active operations and regulatory compliance with MCA requirements.",
  },
  {
    year: "2025",
    title: "Continued Growth",
    description:
      "Latest AGM conducted on 30 September 2025. Company maintains active status and continues to build its aviation services portfolio across Bihar and India.",
  },
];

const complianceItems = [
  {
    label: "Company Name",
    value: "Sunwing Air Services Private Limited",
  },
  { label: "Company Type", value: "Private Limited Company" },
  { label: "Incorporated Under", value: "Companies Act of India" },
  { label: "Country", value: "India" },
  {
    label: "Industry",
    value: "Aviation Services / Air Transport Support",
  },
  {
    label: "Operational Focus",
    value: "Ground Handling, Cargo, Passenger Services",
  },
  {
    label: "Compliance Framework",
    value: "DGCA, IATA Standards, MCA Regulations",
  },
  { label: "CIN", value: "U01100BR2018PTC038937" },
  { label: "GSTIN", value: "10AAHCK2259B1Z5" },
];

function About() {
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
                About Us
              </span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl font-light text-white leading-none mb-6">
              Our Story,
              <br />
              <span className="gold-text italic">Our Mission</span>
            </h1>
            <p className="text-white/40 text-lg font-body max-w-xl leading-relaxed">
              A company built on deep industry knowledge, an unwavering
              commitment to safety, and a vision to become India's most trusted
              aviation services partner.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/4 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <AnimatedSection direction="left">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-10 bg-gold/60" />
                <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                  Who We Are
                </span>
              </div>
              <h2 className="font-display text-5xl font-light text-white leading-tight mb-8">
                More Than a
                <br />
                <span className="gold-text italic">Service Provider</span>
              </h2>
              <p className="text-white/50 text-base font-body leading-relaxed mb-6">
                Sunwing Air Services Pvt. Ltd. is a registered Indian private
                limited company operating in the aviation services sector.
                Incorporated and governed under the provisions of the Companies
                Act of India, the company brings together seasoned aviation
                professionals, logistics specialists, and customer service
                experts united by a single mission.
              </p>
              <p className="text-white/40 text-sm font-body leading-relaxed mb-10">
                We are not merely a service provider — we are an aviation
                ecosystem partner. Our operations are built around the
                understanding that aviation is a high-stakes, zero-tolerance
                industry where every minute counts, every process matters, and
                every stakeholder deserves the best possible experience.
              </p>

              <div className="flex flex-wrap gap-3">
                {["DGCA Compliant", "IATA Aligned", "MCA Registered", "24/7 Ready"].map(
                  (badge) => (
                    <span
                      key={badge}
                      className="px-4 py-2 text-xs tracking-widest uppercase border border-gold/20 text-gold/60 font-body rounded-sm"
                    >
                      {badge}
                    </span>
                  )
                )}
              </div>
            </AnimatedSection>

            {/* Right — Quote block */}
            <AnimatedSection direction="right">
              <div className="relative glass gold-border rounded-sm p-12 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
                <div className="absolute top-6 left-8 text-gold/10 font-display text-[120px] leading-none font-bold select-none">
                  "
                </div>

                <div className="relative z-10">
                  <p className="font-display text-2xl text-white/80 font-light leading-relaxed italic mb-8">
                    To provide safe, efficient, and customer-centric aviation
                    ground and support services that empower airlines, airports,
                    cargo operators, and passengers — creating value at every
                    point of the aviation value chain.
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="h-px w-8 bg-gold/40" />
                    <span className="text-gold/60 text-xs tracking-[0.3em] uppercase font-body">
                      Our Mission
                    </span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative py-32 bg-navy-900 overflow-hidden border-y border-gold/10">
        <div className="absolute inset-0 bg-grid opacity-10" />

        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                Direction
              </span>
              <div className="h-px w-10 bg-gold/60" />
            </div>
            <h2 className="font-display text-5xl font-light text-white">
              Mission &{" "}
              <span className="gold-text italic">Vision</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <AnimatedSection direction="left">
              <div className="group glass gold-border rounded-sm p-10 h-full relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center">
                      <Target size={16} className="text-gold" />
                    </div>
                    <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">
                      Our Mission
                    </span>
                  </div>
                  <p className="font-display text-xl text-white/80 font-light leading-relaxed italic">
                    "To provide safe, efficient, and customer-centric aviation
                    ground and support services that empower airlines, airports,
                    cargo operators, and passengers — creating value at every
                    point of the aviation value chain, while upholding the
                    highest standards of regulatory compliance and professional
                    integrity."
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Vision */}
            <AnimatedSection direction="right">
              <div className="group glass gold-border rounded-sm p-10 h-full relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center">
                      <Award size={16} className="text-gold" />
                    </div>
                    <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">
                      Our Vision
                    </span>
                  </div>
                  <p className="font-display text-xl text-white/80 font-light leading-relaxed italic">
                    "To be recognised as India's most trusted and preferred
                    aviation services partner — known for operational
                    reliability, trained human capital, innovative service
                    delivery, and an unyielding commitment to the advancement of
                    India's civil aviation sector."
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection className="mb-20">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                Our Journey
              </span>
            </div>
            <h2 className="font-display text-5xl font-light text-white">
              Company{" "}
              <span className="gold-text italic">Timeline</span>
            </h2>
          </AnimatedSection>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gold/10" />

            <div className="space-y-16">
              {timeline.map((item, i) => (
                <AnimatedSection
                  key={item.year}
                  delay={i * 0.1}
                  direction={i % 2 === 0 ? "left" : "right"}
                >
                  <div
                    className={`relative flex items-start gap-8 ${
                      i % 2 === 0
                        ? "md:flex-row"
                        : "md:flex-row-reverse"
                    } flex-row`}
                  >
                    {/* Content */}
                    <div
                      className={`flex-1 ${
                        i % 2 === 0 ? "md:text-right md:pr-16" : "md:pl-16"
                      } pl-16 md:pl-0`}
                    >
                      <div className="glass gold-border rounded-sm p-8 inline-block w-full md:max-w-md">
                        <div className="flex items-center gap-3 mb-3 md:justify-start">
                          <Calendar size={14} className="text-gold/60" />
                          <span className="text-xs tracking-widest text-gold/60 uppercase font-body">
                            {item.year}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl text-white font-light mb-3">
                          {item.title}
                        </h3>
                        <p className="text-white/40 text-sm font-body leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Dot */}
                    <div className="absolute left-8 md:left-1/2 top-8 -translate-x-1/2 w-3 h-3 rounded-full bg-gold border-2 border-navy-950 z-10" />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="relative py-32 bg-navy-900 overflow-hidden border-y border-gold/10">
        <div className="absolute inset-0 bg-grid opacity-10" />

        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection className="mb-20">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                What Drives Us
              </span>
            </div>
            <h2 className="font-display text-5xl font-light text-white">
              Core <span className="gold-text italic">Values</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 0.1}>
                <div className="group p-8 border border-gold/10 hover:border-gold/30 rounded-sm transition-all duration-300 h-full hover:bg-gold/2">
                  <div className="flex items-start gap-4 mb-4">
                    <CheckCircle
                      size={18}
                      className="text-gold/50 mt-0.5 shrink-0 group-hover:text-gold transition-colors duration-300"
                    />
                    <h3 className="font-display text-xl text-white font-light">
                      {value.title}
                    </h3>
                  </div>
                  <p className="text-white/40 text-sm font-body leading-relaxed pl-8">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Company at a Glance */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/4 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                Corporate Profile
              </span>
            </div>
            <h2 className="font-display text-5xl font-light text-white">
              Company at a{" "}
              <span className="gold-text italic">Glance</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection>
            <div className="glass gold-border rounded-sm overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
              <div className="divide-y divide-gold/10">
                {complianceItems.map((item, i) => (
                  <div
                    key={item.label}
                    className="flex flex-col sm:flex-row sm:items-center gap-2 px-8 py-5 hover:bg-gold/3 transition-colors duration-300"
                  >
                    <span className="text-xs tracking-widest uppercase text-gold/50 font-body sm:w-48 shrink-0">
                      {item.label}
                    </span>
                    <span className="text-white/70 text-sm font-body">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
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
              Ready to Partner with{" "}
              <span className="gold-text italic">Sunwing?</span>
            </h2>
            <p className="text-white/40 text-base font-body leading-relaxed mb-10">
              Whether you're an airline, cargo operator, freight forwarder, or
              aviation business — we invite you to reach out for a detailed
              service proposal tailored to your specific needs.
            </p>
            <div className="flex flex-wrap justify-center gap-5">
              <Link
                to="/contact"
                className="group flex items-center gap-3 px-8 py-4 bg-gold text-navy-950 text-sm tracking-widest uppercase font-body font-medium hover:bg-gold-light transition-all duration-300"
              >
                Get In Touch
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

export default About;