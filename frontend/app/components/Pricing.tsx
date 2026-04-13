"use client";
import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter",
    tagline: "For solo founders & microenterprises",
    price: "₹4,999",
    period: "/mo",
    setup: "+ one-time setup",
    features: [
      "1 AI voice agent",
      "Up to 500 calls/month",
      "Hindi & English support",
      "Basic call analytics",
      "Email summary reports",
      "Standard support (48h SLA)",
    ],
    cta: "Get Started",
    href: "#contact",
    highlighted: false,
    color: "#6C63FF",
  },
  {
    name: "Growth",
    tagline: "Best for scaling SMEs",
    price: "₹9,999",
    period: "/mo",
    setup: "+ one-time setup",
    features: [
      "3 AI voice agents",
      "Unlimited calls",
      "Hinglish + multi-dialect",
      "CRM & Airtable sync",
      "Live analytics dashboard",
      "Appointment booking",
      "Priority support (8h SLA)",
    ],
    cta: "Book a Demo",
    href: "#contact",
    highlighted: true,
    color: "#00D2FF",
  },
  {
    name: "Enterprise",
    tagline: "Custom deployment at any scale",
    price: "Custom",
    period: "",
    setup: "White-label available",
    features: [
      "Unlimited agents & lines",
      "Custom voice persona training",
      "On-premise / private cloud",
      "Full API access",
      "Dedicated success manager",
      "SLA-backed 99.9% uptime",
    ],
    cta: "Contact Us",
    href: "#contact",
    highlighted: false,
    color: "#A78BFA",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding px-6 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6C63FF]/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="badge-chip mb-4 inline-flex">Pricing</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Simple, transparent{" "}
            <span className="gradient-text">pricing</span>
          </h2>
          <p className="text-[#8A8FA8] mt-4 max-w-xl mx-auto">
            No hidden fees, no per-call surprises. Just predictable pricing that
            scales with your business.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-7 flex flex-col ${
                plan.highlighted
                  ? "bg-gradient-to-b from-[#6C63FF]/20 to-[#00D2FF]/10 border border-[#6C63FF]/40 shadow-2xl shadow-[#6C63FF]/10"
                  : "glass-card"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#6C63FF] to-[#00D2FF] text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    <Sparkles size={12} />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <div
                  className="text-xs font-bold tracking-widest mb-1"
                  style={{ color: plan.color }}
                >
                  {plan.name.toUpperCase()}
                </div>
                <p className="text-[#8A8FA8] text-sm mb-4">{plan.tagline}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">
                    {plan.price}
                  </span>
                  <span className="text-[#8A8FA8] text-sm">{plan.period}</span>
                </div>
                <p className="text-xs text-[#8A8FA8] mt-1">{plan.setup}</p>
              </div>

              <div className="h-px bg-white/5 mb-6" />

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-[#B0B5CC]">
                    <Check
                      size={15}
                      className="mt-0.5 shrink-0"
                      style={{ color: plan.color }}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                id={`pricing-cta-${plan.name.toLowerCase()}`}
                href={plan.href}
                className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  plan.highlighted
                    ? "bg-gradient-to-r from-[#6C63FF] to-[#00D2FF] text-white hover:opacity-90 shadow-lg shadow-[#6C63FF]/30"
                    : "border border-white/10 text-[#B0B5CC] hover:border-white/20 hover:text-white"
                }`}
              >
                {plan.cta}
                <ArrowRight size={15} />
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs text-[#8A8FA8] mt-8"
        >
          All plans include a 7-day free trial. No credit card required.
        </motion.p>
      </div>
    </section>
  );
}
