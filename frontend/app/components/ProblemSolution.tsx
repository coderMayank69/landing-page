"use client";
import { motion } from "framer-motion";
import { PhoneMissed, Radio, DollarSign, ArrowRight, CheckCircle2 } from "lucide-react";

const problems = [
  {
    icon: PhoneMissed,
    title: "Missed calls = lost revenue",
    desc: "Every unanswered call is a lost lead. Businesses lose 30–40% of inquiries just because no one picked up in time.",
    color: "#FF6B6B",
  },
  {
    icon: Radio,
    title: "Rigid IVR = terrible UX",
    desc: "Robotic \"press 1, press 2\" flows frustrate customers and destroy trust before the conversation even starts.",
    color: "#FFB347",
  },
  {
    icon: DollarSign,
    title: "Human agents = high cost",
    desc: "Hiring, training, and retaining front-desk staff is expensive. And they can't work 24/7 or handle multiple calls at once.",
    color: "#00D2FF",
  },
];

export default function ProblemSolution() {
  return (
    <section className="section-padding px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="badge-chip mb-4 inline-flex">The Problem</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Your front desk is{" "}
            <span className="gradient-text">bleeding revenue</span>
          </h2>
          <p className="text-[#8A8FA8] mt-4 max-w-xl mx-auto">
            SMEs lose thousands every month to missed calls, poor automation,
            and expensive staffing. Here&apos;s where it breaks.
          </p>
        </motion.div>

        {/* Problem cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 hover:border-white/10 transition-all duration-300 group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${p.color}15`, border: `1px solid ${p.color}25` }}
              >
                <p.icon size={22} style={{ color: p.color }} />
              </div>
              <h3 className="font-semibold text-white mb-2">{p.title}</h3>
              <p className="text-sm text-[#8A8FA8] leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Arrow divider */}
        <motion.div
          initial={{ opacity: 0, scaleY: 0.5 }}
          whileInView={{ opacity: 1, scaleY: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-14"
        >
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#6C63FF]" />
          <div className="w-8 h-8 rounded-full bg-[#6C63FF] flex items-center justify-center">
            <ArrowRight size={14} className="text-white rotate-90" />
          </div>
          <div className="w-px h-12 bg-gradient-to-b from-[#6C63FF] to-transparent" />
          <p className="text-xs font-semibold tracking-widest text-[#6C63FF] uppercase mt-2">
            The Solution
          </p>
        </motion.div>

        {/* Solution strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-[#6C63FF]/25 bg-gradient-to-br from-[#6C63FF]/10 to-[#00D2FF]/5 p-8 md:p-10 text-center"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            AI voice agents that{" "}
            <span className="gradient-text">feel human</span>
          </h3>
          <p className="text-[#8A8FA8] max-w-2xl mx-auto mb-8">
            AgentHub deploys autonomous voice agents that handle every incoming
            call, qualify leads intelligently, and nudge them to book — all in
            under 800ms, all day, every day.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              "Handles 100+ concurrent calls",
              "Speaks Hinglish, Hindi & English",
              "Syncs to your CRM in real-time",
            ].map((f) => (
              <div
                key={f}
                className="flex items-center gap-2 text-sm text-[#B0B5CC]"
              >
                <CheckCircle2 size={16} className="text-[#6C63FF] shrink-0" />
                {f}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
