"use client";
import { motion } from "framer-motion";
import { Building2, ShoppingBag, Wrench, BrainCircuit } from "lucide-react";

const industries = [
  {
    icon: Building2,
    title: "Real Estate",
    desc: "Qualify buyer & seller leads 24/7, book site visits, and answer FAQs automatically.",
    color: "#6C63FF",
  },
  {
    icon: ShoppingBag,
    title: "Local Retail & D2C",
    desc: "Handle order queries, product inquiries, and customer callbacks at scale.",
    color: "#00D2FF",
  },
  {
    icon: Wrench,
    title: "Service Businesses",
    desc: "Capture service requests, route to technicians, and confirm appointments instantly.",
    color: "#A78BFA",
  },
  {
    icon: BrainCircuit,
    title: "AI Agencies",
    desc: "White-label AgentHub to offer voice AI as a service to your own client base.",
    color: "#34D399",
  },
];

export default function Industries() {
  return (
    <section className="section-padding px-6 relative bg-[#0C0D13]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#A78BFA]/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="badge-chip mb-4 inline-flex">Industries</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Built for businesses that{" "}
            <span className="gradient-text">run on calls</span>
          </h2>
          <p className="text-[#8A8FA8] mt-4 max-w-xl mx-auto">
            Any business that receives inbound calls can immediately benefit
            from AgentHub&apos;s autonomous voice infrastructure.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass-card rounded-2xl p-6 text-center group cursor-default hover:border-white/10 transition-colors duration-300"
            >
              <div
                className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-4"
                style={{
                  background: `${ind.color}15`,
                  border: `1px solid ${ind.color}25`,
                }}
              >
                <ind.icon size={26} style={{ color: ind.color }} />
              </div>
              <h3 className="font-semibold text-white mb-2">{ind.title}</h3>
              <p className="text-sm text-[#8A8FA8] leading-relaxed">{ind.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <p className="text-xs font-semibold tracking-widest text-[#8A8FA8] uppercase mb-6">
            Trusted by SMEs across India
          </p>
          <div className="flex flex-wrap justify-center gap-10 opacity-40 grayscale">
            {["PropTech Inc.", "QuickMart", "ServFix Pro", "LaunchPad AI"].map(
              (brand) => (
                <span
                  key={brand}
                  className="text-sm font-bold text-white tracking-wide"
                >
                  {brand}
                </span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
