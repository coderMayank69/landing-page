"use client";
import { Zap, Share2, ExternalLink, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#08090D] px-6 py-14">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Logo + tagline */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6C63FF] to-[#00D2FF] flex items-center justify-center">
                <Zap size={16} className="text-white fill-white" />
              </div>
              <span className="font-bold text-white text-lg">
                AgentHub<span className="text-[#6C63FF]">AI</span>
              </span>
            </a>
            <p className="text-[#8A8FA8] text-sm leading-relaxed mb-5">
              Autonomous voice agents for Indian SMEs. Sub-800ms. 24/7. No downtime.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-8 h-8 rounded-lg border border-white/8 flex items-center justify-center text-[#8A8FA8] hover:text-white hover:border-white/20 transition-all"
                aria-label="Twitter / X"
              >
                <Share2 size={14} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-lg border border-white/8 flex items-center justify-center text-[#8A8FA8] hover:text-white hover:border-white/20 transition-all"
                aria-label="LinkedIn"
              >
                <ExternalLink size={14} />
              </a>
              <a
                href="mailto:hello@agenthub.ai"
                className="w-8 h-8 rounded-lg border border-white/8 flex items-center justify-center text-[#8A8FA8] hover:text-white hover:border-white/20 transition-all"
                aria-label="Email"
              >
                <Mail size={14} />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-3">
              {["Features", "How It Works", "Pricing", "Security"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase().replace(/ /g, "-")}`}
                    className="text-sm text-[#8A8FA8] hover:text-white transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {["About", "Blog", "Careers", "Contact"].map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm text-[#8A8FA8] hover:text-white transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Contact</h4>
            <div className="space-y-3">
              <a
                href="mailto:hello@agenthub.ai"
                className="flex items-center gap-2 text-sm text-[#8A8FA8] hover:text-white transition-colors"
              >
                <Mail size={14} />
                hello@agenthub.ai
              </a>
              <a
                href="tel:+918888888888"
                className="flex items-center gap-2 text-sm text-[#8A8FA8] hover:text-white transition-colors"
              >
                <Phone size={14} />
                +91 88888 88888
              </a>
            </div>
            <div className="mt-6">
              <a
                id="footer-cta-book-demo"
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-semibold bg-[#6C63FF]/15 border border-[#6C63FF]/30 text-[#A8A3FF] px-4 py-2 rounded-lg hover:bg-[#6C63FF]/25 transition-colors"
              >
                Book a Demo →
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#5A5F75]">
            © 2026 AgentHub AI. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (l) => (
                <a
                  key={l}
                  href="#"
                  className="text-xs text-[#5A5F75] hover:text-[#8A8FA8] transition-colors"
                >
                  {l}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
