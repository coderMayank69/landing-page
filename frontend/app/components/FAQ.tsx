"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How quickly can you deploy an AI voice agent for my business?",
    a: "Typically within 48 hours of receiving your business information, call scripts, and CRM credentials. We handle all the technical setup — you just share the business context.",
  },
  {
    q: "What languages does AgentHub support?",
    a: "AgentHub currently supports Hindi, English, and Hinglish (mixed Hindi-English as commonly spoken in India). We also support several regional accents and are continuously expanding dialect coverage.",
  },
  {
    q: "How does the CRM integration work?",
    a: "After every call, AgentHub automatically pushes lead data (name, phone, intent, qualification status, next step) to your CRM or Airtable. We support HubSpot, Zoho, Salesforce, and Airtable natively. Custom integrations are available for Enterprise plans.",
  },
  {
    q: "Is the voice agent really under 800ms response time?",
    a: "Yes. Our infrastructure is optimized end-to-end — from speech recognition to LLM inference to text-to-speech — to achieve sub-800ms response latency in most conditions. This ensures conversations feel completely natural.",
  },
  {
    q: "Can I customize the agent's voice and persona?",
    a: "Absolutely. On Growth and Enterprise plans, you can define the agent's name, tone, call script, FAQ knowledge base, and even the voice persona (gender, accent, speaking pace).",
  },
  {
    q: "What happens if the AI can't handle a call?",
    a: "Our agents are designed with graceful fallback. If it detects a situation outside its scope (e.g., a highly complex complaint), it will politely ask to schedule a callback and escalate to a human agent via SMS/email alert.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="border border-white/5 rounded-xl overflow-hidden"
    >
      <button
        id={`faq-item-${index}`}
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-[#12141A] hover:bg-[#1A1C25] transition-colors duration-200"
      >
        <span className="font-medium text-white text-sm leading-snug">{q}</span>
        <span className="shrink-0 w-7 h-7 rounded-full border border-white/10 flex items-center justify-center">
          {open ? (
            <Minus size={14} className="text-[#6C63FF]" />
          ) : (
            <Plus size={14} className="text-[#8A8FA8]" />
          )}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-6 py-4 text-sm text-[#8A8FA8] leading-relaxed bg-[#0E0F15] border-t border-white/5">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="section-padding px-6 relative bg-[#0C0D13]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6C63FF]/20 to-transparent" />

      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="badge-chip mb-4 inline-flex">FAQ</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Frequently asked{" "}
            <span className="gradient-text">questions</span>
          </h2>
          <p className="text-[#8A8FA8] mt-4">
            Everything you need to know before booking a demo.
          </p>
        </motion.div>

        <div className="space-y-2">
          {faqs.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
