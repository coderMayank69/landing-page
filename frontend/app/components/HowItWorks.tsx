"use client";
import { motion } from "framer-motion";
import { Rocket, PhoneCall, BarChart3 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Rocket,
    title: "Deploy in 48 hours",
    desc: "Share your business context, call scripts, and CRM credentials. We configure and deploy your custom AI agent — no engineering required on your end.",
    color: "#6C63FF",
  },
  {
    number: "02",
    icon: PhoneCall,
    title: "Agent handles every call",
    desc: "Your AI agent picks up every inbound call instantly, qualifies the lead with intelligent questions, and books appointments directly into your calendar.",
    color: "#00D2FF",
  },
  {
    number: "03",
    icon: BarChart3,
    title: "You watch. You grow.",
    desc: "Track conversions, call recordings, lead quality scores, and CRM data in your real-time dashboard. Iterate and improve with zero downtime.",
    color: "#A78BFA",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding px-6 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00D2FF]/30 to-transparent" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="badge-chip mb-4 inline-flex">How It Works</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            From zero to live in{" "}
            <span className="gradient-text">48 hours</span>
          </h2>
          <p className="text-[#8A8FA8] mt-4 max-w-xl mx-auto">
            No complex integrations. No long onboarding. Just a fast,
            professional deployment that starts converting on day one.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-[28px] md:left-1/2 top-12 bottom-12 w-px bg-gradient-to-b from-[#6C63FF] via-[#00D2FF] to-[#A78BFA] opacity-20 hidden md:block" />

          <div className="space-y-10">
            {steps.map((s, i) => (
              <motion.div
                key={s.number}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 ${
                  i % 2 !== 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Step card */}
                <div className="flex-1">
                  <div className="glass-card rounded-2xl p-7 hover:border-white/10 transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: `${s.color}15`,
                          border: `1px solid ${s.color}25`,
                        }}
                      >
                        <s.icon size={20} style={{ color: s.color }} />
                      </div>
                      <div>
                        <div
                          className="text-xs font-bold tracking-widest mb-2"
                          style={{ color: s.color }}
                        >
                          STEP {s.number}
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">
                          {s.title}
                        </h3>
                        <p className="text-sm text-[#8A8FA8] leading-relaxed">
                          {s.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center node (desktop) */}
                <div className="hidden md:flex w-14 h-14 shrink-0 rounded-full border-2 border-[#1A1C25] items-center justify-center z-10 relative">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white"
                    style={{ background: s.color }}
                  >
                    {s.number}
                  </div>
                </div>

                {/* Spacer on alternating side */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
