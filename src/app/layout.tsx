import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";
import MotionProvider from "@/components/MotionProvider";
import { Analytics } from "@vercel/analytics/next";
import { profile } from "@/data/profile";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteTitle = `${profile.name} — ${profile.title}`;
const siteDescription =
  "AI strategy, agentic ecosystems, software factory and DevOps, cloud, data platforms, AI governance and managed engineering. Live demos for every offering. Former Director of GenAI & Engineering at Capital One.";

export const metadata: Metadata = {
  title: { default: siteTitle, template: `%s — ${profile.name}` },
  description: siteDescription,
  metadataBase: new URL(profile.siteUrl),
  keywords: [
    "GenAI consultant",
    "AI consultant India",
    "Claude Code consulting",
    "AI coding agents rollout",
    "enterprise RAG",
    "AI governance",
    "GenAI training",
    "fractional head of AI",
    "Bengaluru",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: profile.siteUrl,
    siteName: profile.name,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription },
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
};

export const viewport: Viewport = {
  themeColor: "#06070a",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${profile.name} — GenAI Consulting & Training`,
  url: profile.siteUrl,
  email: profile.email,
  telephone: profile.phoneHref,
  areaServed: "Worldwide",
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  founder: {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    sameAs: [profile.linkedin],
    alumniOf: ["Capital One", "Paytm", "Mobileum", "Ericsson"],
    knowsAbout: ["Generative AI", "AI coding agents", "Retrieval-augmented generation", "AI governance", "Platform engineering", "FinOps"],
  },
  serviceType: [
    "Generative AI consulting",
    "AI coding agents rollout",
    "AI platform engineering",
    "AI governance",
    "Corporate AI training",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-ink-950 text-mist-100 min-h-screen flex flex-col`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] btn btn-primary"
        >
          Skip to content
        </a>
        <div aria-hidden className="noise-overlay fixed inset-0 pointer-events-none z-0" />
        <Navbar />
        <main id="main" className="flex-1 relative z-10">
          <MotionProvider>{children}</MotionProvider>
        </main>
        <Footer />
        <StickyCTA />
        <Analytics />
      </body>
    </html>
  );
}
