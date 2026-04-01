import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";
import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import AnimatedSection from "../components/AnimatedSection";
import { services, values } from "../data/content";

function Home() {
  return (
    <main>
      {/* Hero */}
      <Hero />

      {/* Welcome Strip */}
      <section className="relative bg-navy-900 border-y border-gold/10 py-6 overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex gap-16 whitespace-nowrap"
        >
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-16 items-center">
              {[
                "Ground Handling",
                "Air Cargo",
                "Passenger Facilitation",
                "Airline Representation",
                "Cargo Forwarding",
                "Airport Support",
                "DGCA Compliant",
                "IATA Aligned",
                "24/7 Operations",
              ].map((item) => (
                <span
                  key={item}
                  className="text-xs tracking-[0.3em] uppercase text-white/30 font-body flex items-center gap-4"
                >
                  {item}
                  <span className="text-gold/30">✦</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </section>

      {/* About Intro */}
      <section className="relative py-32 bg-navy-950 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/4 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Left */}
            <div>
              <AnimatedSection direction="left">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-10 bg-gold/60" />
                  <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                    Who We Are
                  </span>
                </div>
                <h2 className="font-display text-5xl md:text-6xl font-light text-white leading-tight mb-8">
                  India's Aviation
                  <br />
                  <span className="gold-text italic">Ecosystem Partner</span>
                </h2>
                <p className="text-white/50 text-base font-body leading-relaxed mb-6">
                  Sunwing Air Services Pvt. Ltd. is a registered Indian private
                  limited company operating in the aviation services sector —
                  bringing together seasoned aviation professionals, logistics
                  specialists, and customer service experts united by a single
                  mission.
                </p>
                <p className="text-white/40 text-sm font-body leading-relaxed mb-10">
                  We are not merely a service provider — we are an aviation
                  ecosystem partner. Our operations are built around the
                  understanding that aviation is a high-stakes, zero-tolerance
                  industry where every minute counts and every process matters.
                </p>
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-3 text-gold text-sm tracking-widest uppercase font-body border-b border-gold/30 pb-1 hover:border-gold transition-colors duration-300"
                >
                  Discover Our Story
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </Link>
              </AnimatedSection>
            </div>

            {/* Right — visual card */}
            <AnimatedSection direction="right">
              <div className="relative">
                {/* Main card */}
                <div className="glass gold-border rounded-sm p-10 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

                  <div className="font-display text-7xl text-gold/10 font-bold mb-4">
                    2018
                  </div>
                  <p className="text-white/60 text-sm font-body mb-8 leading-relaxed">
                    Incorporated under the Companies Act of India, Sunwing has
                    steadily built operational capabilities, human resources,
                    and client relationships across India's civil aviation
                    sector.
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "Service Lines", value: "6+" },
                      { label: "Compliance", value: "DGCA" },
                      { label: "Availability", value: "24/7" },
                      { label: "Standard", value: "IATA" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="border border-gold/10 p-4 rounded-sm"
                      >
                        <div className="font-display text-2xl text-gold font-light">
                          {item.value}
                        </div>
                        <div className="text-white/40 text-xs tracking-widest uppercase font-body mt-1">
                          {item.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3,
                    ease: "easeInOut",
                  }}
                  className="absolute -bottom-6 -right-6 glass gold-border rounded-sm px-5 py-4"
                >
                  <div className="text-xs tracking-widest text-gold/70 uppercase font-body">
                    Incorporated
                  </div>
                  <div className="font-display text-white text-lg">
                    Patna, Bihar
                  </div>
                </motion.div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-32 bg-navy-900 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                What We Do
              </span>
              <div className="h-px w-10 bg-gold/60" />
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-light text-white mb-6">
              Comprehensive Aviation
              <br />
              <span className="gold-text italic">Support Services</span>
            </h2>
            <p className="text-white/40 text-base font-body max-w-xl mx-auto leading-relaxed">
              Every critical operational need of airlines, airports, cargo
              operators, and passengers — delivered by trained professionals
              under strictly defined SOPs.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          <AnimatedSection className="text-center mt-14">
            <Link
              to="/services"
              className="group inline-flex items-center gap-3 px-8 py-4 border border-gold/30 text-gold text-sm tracking-widest uppercase font-body hover:bg-gold hover:text-navy-950 transition-all duration-300"
            >
              View All Services
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative py-32 bg-navy-950 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/4 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection className="mb-20">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                Our Foundation
              </span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-light text-white">
              Core Values That
              <br />
              <span className="gold-text italic">Define Us</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 0.1}>
                <div className="group p-8 border border-gold/10 hover:border-gold/30 rounded-sm transition-colors duration-300 h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <CheckCircle
                      size={18}
                      className="text-gold/60 mt-0.5 shrink-0 group-hover:text-gold transition-colors duration-300"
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

      {/* India Aviation Context Banner */}
      <section className="relative py-24 bg-navy-900 overflow-hidden border-y border-gold/10">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950" />
        <div className="absolute inset-0 bg-grid opacity-10" />

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <AnimatedSection>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                The Opportunity
              </span>
              <div className="h-px w-10 bg-gold/60" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-light text-white mb-8 max-w-3xl mx-auto leading-tight">
              India is the World's{" "}
              <span className="gold-text">Third-Largest</span> Domestic
              Aviation Market
            </h2>
            <p className="text-white/40 text-base font-body leading-relaxed max-w-2xl mx-auto mb-12">
              With passenger traffic projected to exceed 300 million annually
              and air cargo volumes doubling over the coming decade, the demand
              for professional aviation support services has never been greater.
              Sunwing Air Services stands ready.
            </p>
            <Link
              to="/about"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gold text-navy-950 text-sm tracking-widest uppercase font-body font-medium hover:bg-gold-light transition-all duration-300"
            >
              Our Story
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 bg-navy-950 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold/5 rounded-full blur-3xl" />

        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <AnimatedSection>
            <p className="font-display text-gold/60 text-xl italic mb-4">
              Ready to elevate your operations?
            </p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-white mb-8 leading-tight">
              Let's Build Something
              <br />
              <span className="gold-text italic">Exceptional Together</span>
            </h2>
            <p className="text-white/40 text-base font-body leading-relaxed mb-12">
              Whether you are an airline seeking a dependable ground handling
              partner, a cargo operator looking for specialist freight support,
              or a business with aviation-related requirements — we are ready to
              hear from you.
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

export default Home;