import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Plane,
  Package,
  Users,
  Building2,
  Globe,
  Shield,
  ArrowRight,
  CheckCircle,
  ChevronDown,
} from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import { services, faqs } from "../data/content";

const iconMap = {
  Plane,
  Package,
  Users,
  Building2,
  Globe,
  Shield,
};

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false);

  return (
    <AnimatedSection delay={index * 0.08}>
      <div className="border border-gold/10 rounded-sm overflow-hidden">
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between gap-4 px-8 py-6 text-left hover:bg-gold/3 transition-colors duration-300"
        >
          <span className="font-body text-white/80 text-sm leading-relaxed pr-4">
            {faq.q}
          </span>
          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="shrink-0"
          >
            <ChevronDown size={16} className="text-gold/60" />
          </motion.div>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="overflow-hidden"
            >
              <div className="px-8 pb-6 border-t border-gold/10">
                <p className="text-white/40 text-sm font-body leading-relaxed pt-5">
                  {faq.a}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AnimatedSection>
  );
}

function Services() {
  const [activeService, setActiveService] = useState(null);

  return (
    <main className="bg-navy-950 pt-28">
      {/* Page Header */}
      <section className="relative py-24 overflow-hidden border-b border-gold/10">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-gold/4 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                What We Offer
              </span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl font-light text-white leading-none mb-6">
              Our Aviation
              <br />
              <span className="gold-text italic">Services</span>
            </h1>
            <p className="text-white/40 text-lg font-body max-w-xl leading-relaxed">
              A comprehensive portfolio of aviation support services — every
              critical operational need of airlines, airports, cargo operators,
              and passengers, delivered with precision and excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon];
              const isActive = activeService === service.id;

              return (
                <AnimatedSection key={service.id} delay={index * 0.1}>
                  <motion.div
                    layout
                    onClick={() =>
                      setActiveService(isActive ? null : service.id)
                    }
                    className="group glass gold-border rounded-sm overflow-hidden cursor-pointer"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Top accent */}
                    <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

                    <div className="p-10">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4 mb-6">
                        <div className="flex items-center gap-4">
                          <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                            <div className="absolute inset-0 rounded-full bg-gold/10 group-hover:bg-gold/20 transition-colors duration-300" />
                            {Icon && (
                              <Icon
                                size={20}
                                className="text-gold relative z-10"
                              />
                            )}
                          </div>
                          <div>
                            <span className="text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body block mb-1">
                              {service.tagline}
                            </span>
                            <h3 className="font-display text-2xl text-white font-light">
                              {service.title}
                            </h3>
                          </div>
                        </div>

                        <motion.div
                          animate={{ rotate: isActive ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          className="shrink-0 mt-1"
                        >
                          <ChevronDown size={18} className="text-gold/40" />
                        </motion.div>
                      </div>

                      <p className="text-white/50 text-sm font-body leading-relaxed mb-6">
                        {service.description}
                      </p>

                      {/* Expanded Features */}
                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: 0.4,
                              ease: [0.25, 0.1, 0.25, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-gold/10 pt-6 mb-6">
                              <p className="text-xs tracking-widest uppercase text-gold/50 font-body mb-4">
                                Key Capabilities
                              </p>
                              <ul className="space-y-3">
                                {service.features.map((feature) => (
                                  <motion.li
                                    key={feature}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="flex items-center gap-3 text-white/60 text-sm font-body"
                                  >
                                    <CheckCircle
                                      size={14}
                                      className="text-gold/60 shrink-0"
                                    />
                                    {feature}
                                  </motion.li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-gold/10">
                        <span className="text-xs text-gold/40 font-body tracking-wide">
                          {isActive ? "Click to collapse" : "Click to expand"}
                        </span>
                        <Link
                          to="/contact"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-2 text-gold/60 text-xs tracking-widest uppercase font-body hover:text-gold transition-colors duration-300 group/link"
                        >
                          Get a Quote
                          <ArrowRight
                            size={12}
                            className="group-hover/link:translate-x-1 transition-transform duration-300"
                          />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative py-32 bg-navy-900 overflow-hidden border-y border-gold/10">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/4 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection className="mb-20">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                The Sunwing Difference
              </span>
            </div>
            <h2 className="font-display text-5xl font-light text-white">
              Why Choose{" "}
              <span className="gold-text italic">Sunwing?</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Deep Industry Knowledge",
                description:
                  "Our leadership and operational teams bring hands-on experience from across aviation, logistics, and airport management. We understand the industry from the inside out.",
              },
              {
                title: "Regulatory Compliance",
                description:
                  "We strictly adhere to DGCA regulations, IATA standards, and all applicable Indian aviation laws — ensuring our clients are never exposed to compliance risk.",
              },
              {
                title: "Customised Service Models",
                description:
                  "No two airlines or cargo operators are alike. We design flexible, bespoke service packages tailored to the unique operational and commercial needs of each client.",
              },
              {
                title: "Trained & Certified Workforce",
                description:
                  "Our personnel undergo rigorous training covering safety protocols, cargo handling, passenger facilitation, and emergency response — ensuring readiness at all times.",
              },
              {
                title: "Transparent Reporting",
                description:
                  "We provide detailed operational reports, service-level tracking, and feedback mechanisms to keep our clients fully informed and in control.",
              },
              {
                title: "Scalable Operations",
                description:
                  "Whether you are a regional carrier or a large airline, our service model scales to fit your needs — without compromising on quality or safety.",
              },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.1}>
                <div className="group p-8 border border-gold/10 hover:border-gold/30 rounded-sm transition-all duration-300 h-full">
                  <div className="w-8 h-px bg-gold/40 mb-6 group-hover:w-16 transition-all duration-300" />
                  <h3 className="font-display text-xl text-white font-light mb-4">
                    {item.title}
                  </h3>
                  <p className="text-white/40 text-sm font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Process */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                How It Works
              </span>
              <div className="h-px w-10 bg-gold/60" />
            </div>
            <h2 className="font-display text-5xl font-light text-white">
              Simple{" "}
              <span className="gold-text italic">Booking Process</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-gold/10 via-gold/30 to-gold/10" />

            {[
              {
                step: "01",
                title: "Submit Inquiry",
                description:
                  "Contact us via our website form, phone, or email with your operational requirements and travel details.",
              },
              {
                step: "02",
                title: "Receive Proposal",
                description:
                  "Our team reviews your requirements and responds promptly with a tailored service proposal and quote.",
              },
              {
                step: "03",
                title: "Confirm & Plan",
                description:
                  "Upon confirmation, we coordinate all logistics, clearances, and ground arrangements for your service.",
              },
              {
                step: "04",
                title: "Seamless Execution",
                description:
                  "Our trained professionals execute your service with precision, safety, and excellence — every time.",
              },
            ].map((item, i) => (
              <AnimatedSection key={item.step} delay={i * 0.15}>
                <div className="flex flex-col items-center text-center relative">
                  <div className="w-20 h-20 rounded-full border border-gold/30 flex items-center justify-center mb-6 bg-navy-950 relative z-10">
                    <span className="font-display text-2xl text-gold font-light">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-display text-xl text-white font-light mb-3">
                    {item.title}
                  </h3>
                  <p className="text-white/40 text-sm font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-32 bg-navy-900 overflow-hidden border-t border-gold/10">
        <div className="absolute inset-0 bg-grid opacity-10" />

        <div className="relative max-w-4xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                FAQ
              </span>
              <div className="h-px w-10 bg-gold/60" />
            </div>
            <h2 className="font-display text-5xl font-light text-white">
              Frequently Asked{" "}
              <span className="gold-text italic">Questions</span>
            </h2>
          </AnimatedSection>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={faq.q} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 bg-navy-950 border-t border-gold/10 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] bg-gold/5 rounded-full blur-3xl" />

        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="font-display text-4xl md:text-5xl font-light text-white mb-6">
              Ready to Experience
              <br />
              <span className="gold-text italic">Sunwing's Excellence?</span>
            </h2>
            <p className="text-white/40 text-base font-body leading-relaxed mb-10">
              Contact our team today for a detailed service proposal tailored
              to your specific operational and commercial requirements.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gold text-navy-950 text-sm tracking-widest uppercase font-body font-medium hover:bg-gold-light transition-all duration-300"
            >
              Request a Proposal
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}

export default Services;