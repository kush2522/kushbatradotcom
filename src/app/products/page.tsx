import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProductGrid from "@/components/ProductGrid";
import SectionHeading from "@/components/SectionHeading";
import BookCTA from "@/components/BookCTA";
import { kindNotes, mainProducts, secondaryProducts } from "@/data/products";

export const metadata: Metadata = {
  alternates: { canonical: "/products" },
  title: "Products",
  description:
    "AI Software Factory, AI coding tools launch, distroless image building, SRE, AI-powered chatbots, GenAI integrations and Recruova, built by Kush Batra.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title="Products for building, running and hiring."
        description="Some are live today. Others are set up in your environment or built around your systems. Each one is labelled so you know what you're getting."
      />
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <dl className="mb-10 grid sm:grid-cols-3 gap-6 border-t border-white/[0.08] pt-6 text-sm">
          {Object.entries(kindNotes).map(([kind, note]) => (
            <div key={kind}>
              <dt className="text-mist-100">{kind}</dt>
              <dd className="mt-1 text-mist-400">{note}</dd>
            </div>
          ))}
        </dl>
        <ProductGrid items={mainProducts} />
      </section>
      <section className="mx-auto max-w-6xl px-6 py-12">
        <SectionHeading eyebrow="Also built" title="For restaurants." className="mb-8" />
        <ProductGrid items={secondaryProducts} />
      </section>
      <BookCTA title="Want a guided walkthrough?" text="Tell me which product you're interested in and I'll show you how it would work for your team." />
    </>
  );
}
