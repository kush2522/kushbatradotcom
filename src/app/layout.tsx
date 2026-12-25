import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";
import MotionProvider from "@/components/MotionProvider";
import { Analytics } from "@vercel/analytics/next";
import { products } from "@/data/products";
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
  "AI Software Factory, AI coding tools launch, distroless image building, SRE, AI-powered chatbots, GenAI integrations and Recruova. Built by Kush Batra, former Director of GenAI & Engineering at Capital One.";

export const metadata: Metadata = {
  title: { default: siteTitle, template: `%s — ${profile.name}` },
  description: siteDescription,
  metadataBase: new URL(profile.siteUrl),
  keywords: [
    "AI software factory",
    "AI coding tools",
    "Claude Code rollout",
    "distroless images",
    "SRE",
    "AI chatbot",
    "GenAI integrations",
    "Recruova",
    "Kush Batra",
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
  "@type": "Person",
  name: profile.name,
  url: profile.siteUrl,
  jobTitle: "Product builder and platform engineer",
  email: profile.email,
  telephone: profile.phoneHref,
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  sameAs: [profile.linkedin],
  knowsAbout: products.map((p) => p.name),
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
