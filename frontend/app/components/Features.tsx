"use client";
import { motion } from "framer-motion";
import {
  Zap,
  Globe,
  Database,
  Clock,
  BarChart3,
  MessageSquare,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Sub-800ms Response Time",
    desc: "Industry-leading latency ensures conversations feel completely natural — no awkward silence, no robotic delays.",
    color: "#6C63FF",
  },
  {
    icon: MessageSquare,
    title: "Contextual Autonomy",
    desc: "Our agents handle interruptions, tangents, and off-script moments just like a trained human sales rep would.",
    color: "#00D2FF",
  },
  {
    icon: Globe,
    title: "Hinglish & Multi-Dialect",
    desc: "Speaks fluent Hindi, Hinglish, and English. Understands regional accents and adapts to your customers naturally.",
    color: "#A78BFA",
  },
  {
    icon: Database,
    title: "CRM & Airtable Sync",
    desc: "Every call, lead status, and booking is automatically synced to your CRM or Airtable — zero manual entry.",
    color: "#34D399",
  },
  {
    icon: Clock,
    title: "24/7 Call Handling",
    desc: "No shifts, no sick days, no overtime. Your AI agent is live around the clock and handles unlimited concurrent calls.",
    color: "#F59E0B",
  },
  {
    icon: BarChart3,
    title: "Live Analytics Dashboard",
    desc: "Real-time visibility into call volumes, conversion rates, fallback rates, and agent performance — all in one dashboard.",
    color: "#EC4899",
  },
];

export default function Features() {
  return (
    <section id="features" className="section-padding px-6 relative">
      {/* Subtle divider gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6C63FF]/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="badge-chip mb-4 inline-flex">Features</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Everything you need to{" "}
            <span className="gradient-text">never miss a lead</span>
          </h2>
          <p className="text-[#8A8FA8] mt-4 max-w-xl mx-auto">
            AgentHub packs enterprise-grade voice AI into a product that any
            SME can deploy and own in 48 hours.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="glass-card rounded-2xl p-7 group cursor-default hover:border-white/10 transition-colors duration-300"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{
                  background: `${f.color}15`,
                  border: `1px solid ${f.color}25`,
                }}
              >
                <f.icon size={22} style={{ color: f.color }} />
              </div>
              <h3 className="font-semibold text-white mb-2 text-base">
                {f.title}
              </h3>
              <p className="text-sm text-[#8A8FA8] leading-relaxed">{f.desc}</p>
              {/* Bottom accent line */}
              <div
                className="mt-5 h-0.5 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: f.color }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
