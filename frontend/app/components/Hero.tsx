"use client";
import { motion } from "framer-motion";
import { ArrowRight, Play, PhoneCall } from "lucide-react";

const ticker = [
  "FAST",
  "SECURE",
  "SCALABLE",
  "MULTI-DIALECT",
  "24/7 UPTIME",
  "CRM SYNC",
  "SUB-800MS",
  "PRODUCTION-READY",
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] rounded-full pulse-glow"
          style={{
            background:
              "radial-gradient(circle, rgba(108,99,255,0.18) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full pulse-glow"
          style={{
            background:
              "radial-gradient(circle, rgba(0,210,255,0.12) 0%, transparent 70%)",
            animationDelay: "1.5s",
          }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#6C63FF 1px, transparent 1px), linear-gradient(90deg, #6C63FF 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <span className="badge-chip">
            <span className="w-2 h-2 rounded-full bg-[#00D2FF] inline-block" />
            Now live — Deploy in 48 hours
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight mb-6"
        >
          Your AI Receptionist.
          <br />
          <span className="gradient-text">Always On.</span>{" "}
          <span className="text-white">Never Missed.</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-[#8A8FA8] max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Sub-800ms voice agents that handle inbound calls, qualify leads, and
          book appointments —{" "}
          <strong className="text-[#B0B5CC]">24/7, in any language</strong>.
          Built for Indian SMEs.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            id="hero-cta-book-demo"
            href="#contact"
            className="group flex items-center gap-2 px-7 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-[#6C63FF] to-[#8B85FF] hover:from-[#5A52E0] hover:to-[#6C63FF] transition-all duration-200 shadow-lg shadow-[#6C63FF]/30 hover:shadow-[#6C63FF]/50 hover:scale-105"
          >
            Book a Free Demo
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <a
            id="hero-cta-watch"
            href="#how-it-works"
            className="group flex items-center gap-2 px-7 py-4 rounded-xl font-semibold text-[#B0B5CC] border border-white/10 hover:border-[#6C63FF]/40 hover:text-white hover:bg-white/5 transition-all duration-200"
          >
            <Play size={16} className="fill-current" />
            See How It Works
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5 max-w-3xl mx-auto"
        >
          {[
            { value: "< 800ms", label: "Response Latency" },
            { value: "40%", label: "Fewer Missed Calls" },
            { value: "3×", label: "More Conversions" },
            { value: "99.9%", label: "Uptime SLA" },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-[#12141A] px-6 py-5 flex flex-col items-center"
            >
              <span className="text-2xl font-bold gradient-text">{s.value}</span>
              <span className="text-xs text-[#8A8FA8] mt-1 text-center">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Ticker strip */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-t border-white/5 bg-[#0E0F15] py-3">
        <div className="ticker-track flex gap-8 w-max">
          {[...ticker, ...ticker].map((t, i) => (
            <span
              key={i}
              className="text-xs font-semibold tracking-widest text-[#8A8FA8] flex items-center gap-8"
            >
              {t}
              <span className="text-[#6C63FF]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Floating phone icon */}
      <motion.div
        className="absolute right-12 top-1/2 -translate-y-1/2 hidden xl:block float-orb"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <div className="relative w-56 h-56">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#6C63FF]/20 to-[#00D2FF]/10 blur-3xl" />
          <div className="absolute inset-8 rounded-full border border-[#6C63FF]/20 flex items-center justify-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#6C63FF] to-[#00D2FF] flex items-center justify-center shadow-2xl">
              <PhoneCall size={36} className="text-white" />
            </div>
          </div>
          {/* Pulse rings */}
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-full border border-[#6C63FF]/10"
              style={{
                animation: `pulse-glow ${2 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.4}s`,
                transform: `scale(${1 + i * 0.15})`,
              }}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
