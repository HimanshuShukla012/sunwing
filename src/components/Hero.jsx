import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";

const words = ["Precision.", "Safety.", "Excellence."];

function Hero() {
  const canvasRef = useRef(null);

  // Particle animation on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (
          this.x < 0 ||
          this.x > canvas.width ||
          this.y < 0 ||
          this.y > canvas.height
        ) {
          this.reset();
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 168, 76, ${this.opacity})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < 120; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-navy-950">
      {/* Canvas particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none"
      />

      {/* Background layers */}
      <div className="absolute inset-0 bg-grid opacity-20 z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/40 via-transparent to-navy-950 z-0" />

      {/* Radial glow center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gold/5 blur-3xl z-0" />

      {/* Horizontal gold lines */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="absolute top-[28%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent z-0 origin-left"
      />
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        className="absolute top-[72%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent z-0 origin-right"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="h-px w-12 bg-gold/60" />
          <span className="text-gold/80 text-xs tracking-[0.4em] uppercase font-body">
            Sunwing Air Services Pvt. Ltd.
          </span>
        </motion.div>

        {/* Main Headline */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-display text-6xl md:text-8xl lg:text-9xl font-light text-white leading-none tracking-tight"
          >
            Where the Sky
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-display text-6xl md:text-8xl lg:text-9xl font-light leading-none tracking-tight"
          >
            <span className="gold-text">Is Not the Limit</span>
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-12">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-display text-6xl md:text-8xl lg:text-9xl font-extralight text-white/30 leading-none tracking-tight italic"
          >
            It Is the Beginning.
          </motion.h1>
        </div>

        {/* Animated rotating words */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex items-center gap-4 mb-10"
        >
          <span className="text-white/40 text-sm font-body tracking-widest uppercase">
            Built on
          </span>
          <div className="flex gap-3">
            {words.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + i * 0.15, duration: 0.5 }}
                className="text-sm font-body tracking-widest text-gold/80 uppercase"
              >
                {word}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="text-white/50 text-base md:text-lg font-body font-light max-w-xl leading-relaxed mb-12"
        >
          India's trusted partner in aviation ground handling, air cargo
          logistics, passenger facilitation, and allied airport services —
          delivering excellence at every altitude.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex flex-wrap items-center gap-5"
        >
          <Link
            to="/services"
            className="group flex items-center gap-3 px-8 py-4 bg-gold text-navy-950 text-sm tracking-widest uppercase font-body font-medium hover:bg-gold-light transition-all duration-300"
          >
            Explore Services
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </Link>
          <Link
            to="/contact"
            className="flex items-center gap-3 px-8 py-4 border border-white/20 text-white/70 text-sm tracking-widest uppercase font-body hover:border-gold/40 hover:text-white transition-all duration-300"
          >
            Request a Quote
          </Link>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gold/10 pt-12"
        >
          {[
            { value: "2018", label: "Established" },
            { value: "6+", label: "Service Lines" },
            { value: "DGCA", label: "Compliant" },
            { value: "24/7", label: "Operational" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-display text-4xl text-gold font-light">
                {stat.value}
              </span>
              <span className="text-white/40 text-xs tracking-widest uppercase font-body">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-body">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={16} className="text-gold/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;