import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Mail,
  Phone,
  Send,
  CheckCircle,
  ChevronDown,
  Building2,
  Clock,
} from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";

const inquiryTypes = [
  "Ground Handling Services",
  "Air Cargo & Freight",
  "Passenger Facilitation",
  "Airline Representation",
  "Cargo Forwarding",
  "Airport Support",
  "Charter Flight",
  "General Inquiry",
];

const contactDetails = [
  {
    icon: MapPin,
    label: "Registered Address",
    value: "Gandhi Nagar, Ashiana, Patna — 800025, Bihar, India",
    sub: "Plot 2564, Phulwari, Bihar",
  },
  {
    icon: Mail,
    label: "Email",
    value: "sunwingair@gmail.com",
    href: "mailto:sunwingair@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 XXXXX XXXXX",
    href: "tel:+91XXXXXXXXXX",
    sub: "Available 24/7 for operational queries",
  },
  {
    icon: Building2,
    label: "Company Identity",
    value: "CIN: U01100BR2018PTC038937",
    sub: "GSTIN: 10AAHCK2259B1Z5",
  },
  {
    icon: Clock,
    label: "Operational Hours",
    value: "24 / 7",
    sub: "Round-the-clock availability for emergencies",
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    inquiryType: "",
    origin: "",
    destination: "",
    date: "",
    passengers: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-navy-800/50 border border-gold/15 rounded-sm px-5 py-4 text-white/80 text-sm font-body placeholder-white/20 focus:outline-none focus:border-gold/40 transition-colors duration-300";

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
                Reach Out
              </span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl font-light text-white leading-none mb-6">
              Let's Start a
              <br />
              <span className="gold-text italic">Conversation</span>
            </h1>
            <p className="text-white/40 text-lg font-body max-w-xl leading-relaxed">
              Whether you're an airline, cargo operator, freight forwarder,
              or individual seeking charter services — our team is ready to
              respond promptly with a tailored proposal.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[600px] bg-gold/4 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

            {/* Left — Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatedSection direction="left">
                <div className="flex items-center gap-4 mb-10">
                  <div className="h-px w-10 bg-gold/60" />
                  <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                    Contact Details
                  </span>
                </div>

                <div className="space-y-4">
                  {contactDetails.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}
                        className="group glass gold-border rounded-sm p-6 relative overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-gold/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative z-10 flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center shrink-0 group-hover:border-gold/40 transition-colors duration-300">
                            <Icon size={15} className="text-gold/60" />
                          </div>
                          <div>
                            <p className="text-[10px] tracking-[0.3em] uppercase text-gold/40 font-body mb-1">
                              {item.label}
                            </p>
                            {item.href ? (
  <a
    href={item.href}
    className="text-white/70 text-sm font-body hover:text-gold transition-colors duration-300"
  >
    {item.value}
  </a>
) : (
  <p className="text-white/70 text-sm font-body">
    {item.value}
  </p>
)}
          
                            {item.sub && (
                              <p className="text-white/30 text-xs font-body mt-1">
                                {item.sub}
                              </p>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </AnimatedSection>

              {/* Compliance note */}
              <AnimatedSection direction="left" delay={0.3}>
                <div className="glass gold-border rounded-sm p-6 mt-4">
                  <div className="h-px bg-gradient-to-r from-gold/30 to-transparent mb-4" />
                  <p className="text-white/30 text-xs font-body leading-relaxed">
                    Sunwing Air Services Private Limited is registered in India
                    under the Companies Act. All operations comply with DGCA
                    regulations and applicable Indian aviation laws. We respond
                    to all business inquiries within 24 hours.
                  </p>
                </div>
              </AnimatedSection>
            </div>

            {/* Right — Form */}
            <div className="lg:col-span-3">
              <AnimatedSection direction="right">
                <div className="glass gold-border rounded-sm overflow-hidden">
                  <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

                  <div className="p-10">
                    <AnimatePresence mode="wait">
                      {!submitted ? (
                        <motion.form
                          key="form"
                          initial={{ opacity: 1 }}
                          exit={{ opacity: 0, y: -20 }}
                          onSubmit={handleSubmit}
                          className="space-y-6"
                        >
                          <div className="mb-8">
                            <h2 className="font-display text-3xl text-white font-light mb-2">
                              Request a Proposal
                            </h2>
                            <p className="text-white/40 text-sm font-body">
                              Fill in your details and our team will respond
                              with a tailored service proposal.
                            </p>
                          </div>

                          {/* Name & Company */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body mb-2">
                                Full Name *
                              </label>
                              <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your full name"
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body mb-2">
                                Company / Organisation
                              </label>
                              <input
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="Your company name"
                                className={inputClass}
                              />
                            </div>
                          </div>

                          {/* Email & Phone */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body mb-2">
                                Email Address *
                              </label>
                              <input
                                type="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="your@email.com"
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body mb-2">
                                Phone Number
                              </label>
                              <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+91 XXXXX XXXXX"
                                className={inputClass}
                              />
                            </div>
                          </div>

                          {/* Inquiry Type Dropdown */}
                          <div>
                            <label className="block text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body mb-2">
                              Inquiry Type *
                            </label>
                            <div className="relative">
                              <button
                                type="button"
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                className={`${inputClass} flex items-center justify-between text-left`}
                              >
                                <span
                                  className={
                                    formData.inquiryType
                                      ? "text-white/80"
                                      : "text-white/20"
                                  }
                                >
                                  {formData.inquiryType ||
                                    "Select inquiry type"}
                                </span>
                                <motion.div
                                  animate={{ rotate: dropdownOpen ? 180 : 0 }}
                                  transition={{ duration: 0.3 }}
                                >
                                  <ChevronDown
                                    size={16}
                                    className="text-gold/40"
                                  />
                                </motion.div>
                              </button>

                              <AnimatePresence>
                                {dropdownOpen && (
                                  <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute top-full left-0 right-0 z-20 mt-1 bg-navy-800 border border-gold/20 rounded-sm overflow-hidden shadow-2xl"
                                  >
                                    {inquiryTypes.map((type) => (
                                      <button
                                        key={type}
                                        type="button"
                                        onClick={() => {
                                          setFormData({
                                            ...formData,
                                            inquiryType: type,
                                          });
                                          setDropdownOpen(false);
                                        }}
                                        className="w-full text-left px-5 py-3 text-sm font-body text-white/60 hover:text-white hover:bg-gold/10 transition-colors duration-200"
                                      >
                                        {type}
                                      </button>
                                    ))}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>

                          {/* Origin & Destination (for charter) */}
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                              <label className="block text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body mb-2">
                                Origin
                              </label>
                              <input
                                type="text"
                                name="origin"
                                value={formData.origin}
                                onChange={handleChange}
                                placeholder="From"
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body mb-2">
                                Destination
                              </label>
                              <input
                                type="text"
                                name="destination"
                                value={formData.destination}
                                onChange={handleChange}
                                placeholder="To"
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body mb-2">
                                Passengers
                              </label>
                              <input
                                type="number"
                                name="passengers"
                                value={formData.passengers}
                                onChange={handleChange}
                                placeholder="No."
                                min="1"
                                className={inputClass}
                              />
                            </div>
                          </div>

                          {/* Date */}
                          <div>
                            <label className="block text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body mb-2">
                              Preferred Date
                            </label>
                            <input
                              type="date"
                              name="date"
                              value={formData.date}
                              onChange={handleChange}
                              className={`${inputClass} [color-scheme:dark]`}
                            />
                          </div>

                          {/* Message */}
                          <div>
                            <label className="block text-[10px] tracking-[0.3em] uppercase text-gold/50 font-body mb-2">
                              Message / Requirements
                            </label>
                            <textarea
                              name="message"
                              value={formData.message}
                              onChange={handleChange}
                              rows={4}
                              placeholder="Tell us about your specific requirements, operational needs, or any questions..."
                              className={`${inputClass} resize-none`}
                            />
                          </div>

                          {/* Submit */}
                          <motion.button
                            type="submit"
                            disabled={loading}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-gold text-navy-950 text-sm tracking-widest uppercase font-body font-medium hover:bg-gold-light transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                          >
                            {loading ? (
                              <>
                                <motion.div
                                  animate={{ rotate: 360 }}
                                  transition={{
                                    repeat: Infinity,
                                    duration: 1,
                                    ease: "linear",
                                  }}
                                  className="w-4 h-4 border-2 border-navy-950/30 border-t-navy-950 rounded-full"
                                />
                                Sending...
                              </>
                            ) : (
                              <>
                                <Send size={15} />
                                Submit Request
                              </>
                            )}
                          </motion.button>

                          <p className="text-white/20 text-xs font-body text-center leading-relaxed">
                            We respond to all inquiries within 24 hours.
                            Emergency operational queries are handled
                            immediately.
                          </p>
                        </motion.form>
                      ) : (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5 }}
                          className="flex flex-col items-center justify-center text-center py-16 gap-6"
                        >
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                              delay: 0.2,
                              type: "spring",
                              stiffness: 200,
                            }}
                            className="w-20 h-20 rounded-full border border-gold/30 flex items-center justify-center"
                          >
                            <CheckCircle size={36} className="text-gold" />
                          </motion.div>

                          <div>
                            <h3 className="font-display text-3xl text-white font-light mb-3">
                              Request Received
                            </h3>
                            <p className="text-white/40 text-sm font-body leading-relaxed max-w-sm">
                              Thank you for reaching out to Sunwing Air
                              Services. Our team will review your requirements
                              and respond with a tailored proposal within 24
                              hours.
                            </p>
                          </div>

                          <div className="h-px w-16 bg-gold/30" />

                          <p className="font-display text-gold/60 italic text-lg">
                            "Precision on the Ground. Excellence in the Air."
                          </p>

                          <button
                            onClick={() => {
                              setSubmitted(false);
                              setFormData({
                                name: "",
                                email: "",
                                phone: "",
                                company: "",
                                inquiryType: "",
                                origin: "",
                                destination: "",
                                date: "",
                                passengers: "",
                                message: "",
                              });
                            }}
                            className="mt-4 text-white/30 text-xs tracking-widest uppercase font-body hover:text-white/60 transition-colors duration-300"
                          >
                            Submit Another Inquiry
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* India Map Context */}
      <section className="relative py-24 bg-navy-900 border-t border-gold/10 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold/4 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-10 bg-gold/60" />
              <span className="text-gold/70 text-xs tracking-[0.4em] uppercase font-body">
                Where We Operate
              </span>
              <div className="h-px w-10 bg-gold/60" />
            </div>
            <h2 className="font-display text-4xl font-light text-white">
              Based in{" "}
              <span className="gold-text italic">Patna, Bihar</span>
              {" "}— Serving All of India
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                region: "Eastern India",
                cities: "Patna, Gaya, Bodh Gaya, Rajgir, Ranchi",
                note: "Primary operational zone",
              },
              {
                region: "Northern India",
                cities: "Delhi, Lucknow, Varanasi, Agra",
                note: "On-demand charter routes",
              },
              {
                region: "Pan-India",
                cities: "All major airports & helipads",
                note: "Long-range charter capability",
              },
            ].map((area, i) => (
              <AnimatedSection key={area.region} delay={i * 0.1}>
                <div className="glass gold-border rounded-sm p-8 text-center relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent group-hover:via-gold/40 transition-colors duration-500" />
                  <MapPin
                    size={20}
                    className="text-gold/50 mx-auto mb-4 group-hover:text-gold/70 transition-colors duration-300"
                  />
                  <h3 className="font-display text-xl text-white font-light mb-2">
                    {area.region}
                  </h3>
                  <p className="text-white/40 text-sm font-body mb-3">
                    {area.cities}
                  </p>
                  <span className="text-[10px] tracking-widest uppercase text-gold/40 font-body">
                    {area.note}
                  </span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;