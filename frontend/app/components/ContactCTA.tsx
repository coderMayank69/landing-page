"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Loader2, Shield } from "lucide-react";

export default function ContactCTA() {
  const [form, setForm] = useState({
    name: "",
    business: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_API_URL
          ? `${process.env.NEXT_PUBLIC_API_URL}/api/contact`
          : "/api/contact",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      if (!res.ok) throw new Error("Submission failed");
      setStatus("success");
      setForm({ name: "", business: "", phone: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again or email us directly.");
    }
  };

  return (
    <section id="contact" className="section-padding px-6 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6C63FF]/30 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(ellipse, rgba(108,99,255,0.15) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="badge-chip mb-4 inline-flex">Get Started</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Ready to stop missing calls?
            <br />
            <span className="gradient-text">Book your free demo</span>
          </h2>
          <p className="text-[#8A8FA8] max-w-xl mx-auto">
            Tell us about your business. We&apos;ll show you exactly how
            AgentHub works for your use case — no commitment required.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Trust signals */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {[
              {
                title: "Response within 24 hours",
                desc: "We review every demo request personally and get back to you within one business day.",
              },
              {
                title: "No credit card required",
                desc: "Start with a 7-day free trial. Cancel anytime.",
              },
              {
                title: "Tailored to your business",
                desc: "Every demo is customized to your industry, call volume, and CRM setup.",
              },
              {
                title: "Enterprise-grade security",
                desc: "All calls and data are encrypted in transit and at rest.",
              },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-[#6C63FF]/15 border border-[#6C63FF]/20 flex items-center justify-center shrink-0">
                  <Shield size={16} className="text-[#6C63FF]" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm mb-1">
                    {item.title}
                  </h4>
                  <p className="text-[#8A8FA8] text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {status === "success" ? (
              <div className="glass-card rounded-2xl p-10 text-center">
                <div className="w-16 h-16 rounded-full bg-[#34D399]/15 border border-[#34D399]/30 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 size={30} className="text-[#34D399]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  You&apos;re on the list!
                </h3>
                <p className="text-[#8A8FA8] text-sm">
                  We&apos;ve received your request and will reach out within 24 hours to
                  schedule your personalized demo.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card rounded-2xl p-8 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium text-[#8A8FA8] mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Rahul Sharma"
                      className="w-full bg-[#0E0F15] border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-[#5A5F75] focus:outline-none focus:border-[#6C63FF]/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="business"
                      className="block text-xs font-medium text-[#8A8FA8] mb-2"
                    >
                      Business Name *
                    </label>
                    <input
                      id="business"
                      name="business"
                      required
                      value={form.business}
                      onChange={handleChange}
                      placeholder="PropTech Realty"
                      className="w-full bg-[#0E0F15] border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-[#5A5F75] focus:outline-none focus:border-[#6C63FF]/50 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-medium text-[#8A8FA8] mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#0E0F15] border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-[#5A5F75] focus:outline-none focus:border-[#6C63FF]/50 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-[#8A8FA8] mb-2"
                  >
                    Tell us about your use case
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="We run a real estate agency and receive 50+ calls daily..."
                    className="w-full bg-[#0E0F15] border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-[#5A5F75] focus:outline-none focus:border-[#6C63FF]/50 transition-colors resize-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-red-400 text-xs">{errorMsg}</p>
                )}

                <button
                  id="contact-form-submit"
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#6C63FF] to-[#8B85FF] hover:opacity-90 transition-opacity shadow-lg shadow-[#6C63FF]/25 disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Book My Free Demo
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-[#5A5F75]">
                  By submitting, you agree to our Privacy Policy. No spam, ever.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
