import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Recognition from "@/components/Recognition";
import BookCTA from "@/components/BookCTA";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description:
    "Kush Batra — former Director of Generative AI & Engineering at Capital One, now building AI and platform engineering products in Bengaluru.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Sixteen years of building platforms. Now building products."
        description="From telecom data centres to a 55PB fintech data estate to AI agents at a top US bank — the throughline is the same: ship it, scale it, keep it reliable."
      />
      <About />
      <Experience />
      <Recognition />
      <BookCTA />
    </>
  );
}
