import { motion } from "framer-motion";
import { ArrowDown, Play, Instagram } from "lucide-react";
import aibeastLogo from "@/assets/aibeast-logo.png";

const ease = [0.23, 1, 0.32, 1];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-12 pb-20 overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid" />

      {/* Floating glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-primary/10 blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/10 blur-[150px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-primary/5 blur-[100px] animate-float" />

      {/* Particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-block px-4 py-1.5 mb-6 text-xs font-mono tracking-widest uppercase text-primary bg-primary/10 rounded-full ring-1 ring-primary/20"
        >
          Discover the Future of AI
        </motion.span>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease }}
          className="mb-6 flex justify-center"
        >
          <img
            src={aibeastLogo}
            alt="AIBeast Logo"
            className="w-28 h-28 md:w-36 md:h-36 rounded-2xl object-cover glow-blue"
          />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="text-5xl md:text-7xl font-black tracking-tighter text-gradient"
        >
          AIBeast
        </motion.h1>

        {/* Email */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3, ease }}
          className="mt-2 text-sm font-mono text-muted-foreground"
        >
          aibeast.unofficial@gmail.com
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease }}
          className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-md mx-auto"
        >
          The definitive directory for the next generation of AI tools. Curated for creators, builders & innovators.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease }}
          className="mt-10 flex flex-col gap-3 items-center"
        >
          <motion.a
            href="#tools"
            whileTap={{ scale: 0.97 }}
            className="w-full max-w-xs px-8 py-4 rounded-2xl font-bold text-primary-foreground bg-gradient-to-r from-primary to-accent text-center transition-all glow-blue hover:shadow-lg hover:shadow-primary/20"
          >
            Explore AI Tools
          </motion.a>
          <div className="flex gap-3 w-full max-w-xs">
            <motion.a
              href="https://www.youtube.com/@AiBeast.unofficial"
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.97 }}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm glass-card glass-card-hover text-foreground transition-all"
            >
              <Play className="w-4 h-4" />
              YouTube
            </motion.a>
            <motion.a
              href="https://www.instagram.com/aibeast.unofficial/"
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.97 }}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm glass-card glass-card-hover text-foreground transition-all"
            >
              <Instagram className="w-4 h-4" />
              Instagram
            </motion.a>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-5 h-5 text-muted-foreground mx-auto" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
