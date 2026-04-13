import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#08090D",
};

export const metadata: Metadata = {
  title: "AgentHub AI — Autonomous Voice Agents for SME Lead Generation",
  description:
    "Sub-800ms AI voice agents that handle inbound calls, qualify leads, and book appointments 24/7. Built for Indian SMEs. Deploy in 48 hours.",
  keywords:
    "AI voice agent, SME lead generation, automated calls, AI receptionist, voice AI India, CRM integration, call automation",
  openGraph: {
    title: "AgentHub AI — Autonomous Voice Agents",
    description:
      "Sub-800ms AI voice agents that handle inbound calls, qualify leads, and book appointments 24/7.",
    type: "website",
    locale: "en_IN",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
