import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Plane,
  Package,
  Users,
  Building2,
  Globe,
  Shield,
  ArrowRight,
} from "lucide-react";

const iconMap = {
  Plane,
  Package,
  Users,
  Building2,
  Globe,
  Shield,
};

function ServiceCard({ service, index }) {
  const Icon = iconMap[service.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      whileHover={{ y: -6 }}
      className="group relative glass gold-border rounded-sm p-8 flex flex-col gap-6 cursor-pointer overflow-hidden"
    >
      {/* Hover background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Top corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-px h-8 bg-gold/30 group-hover:h-16 transition-all duration-500" />
        <div className="absolute top-0 right-0 h-px w-8 bg-gold/30 group-hover:w-16 transition-all duration-500" />
      </div>

      {/* Icon */}
      <div className="relative w-12 h-12 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-gold/10 group-hover:bg-gold/20 transition-colors duration-300" />
        {Icon && (
          <Icon
            size={22}
            className="text-gold relative z-10 group-hover:scale-110 transition-transform duration-300"
          />
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2">
        <span className="text-[10px] tracking-[0.3em] uppercase text-gold/60 font-body">
          {service.tagline}
        </span>
        <h3 className="font-display text-xl text-white font-light leading-snug">
          {service.title}
        </h3>
      </div>

      <p className="text-white/50 text-sm font-body leading-relaxed flex-1">
        {service.description}
      </p>

      {/* Features list */}
      <ul className="space-y-2">
        {service.features.slice(0, 3).map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-2 text-white/40 text-xs font-body"
          >
            <div className="w-1 h-1 rounded-full bg-gold/50 shrink-0" />
            {feature}
          </li>
        ))}
        {service.features.length > 3 && (
          <li className="text-gold/40 text-xs font-body pl-3">
            +{service.features.length - 3} more
          </li>
        )}
      </ul>

      {/* Footer link */}
      <Link
        to="/services"
        className="flex items-center gap-2 text-gold/60 text-xs tracking-widest uppercase font-body group-hover:text-gold transition-colors duration-300 mt-auto pt-4 border-t border-gold/10"
      >
        Learn More
        <ArrowRight
          size={12}
          className="group-hover:translate-x-1 transition-transform duration-300"
        />
      </Link>
    </motion.div>
  );
}

export default ServiceCard;