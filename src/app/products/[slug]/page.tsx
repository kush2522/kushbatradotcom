import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, PlayCircle } from "lucide-react";
import BookCTA from "@/components/BookCTA";
import { productBySlug, products } from "@/data/products";
import { contactHref } from "@/data/topics";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return {};
  return { title: `${p.name} — ${p.tagline}`, description: p.summary, alternates: { canonical: `/products/${p.slug}` } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) notFound();

  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-10">
        <Link href="/products" className="inline-flex items-center gap-1 text-sm text-mist-400 hover:text-accent-cyan">
          <ArrowLeft size={14} /> All products
        </Link>
        <p className="mt-8 eyebrow">{p.kind}</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight text-mist-100">{p.name}</h1>
        <p className="mt-3 text-xl text-mist-300 max-w-2xl">{p.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          {p.demoUrl && (
            <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <PlayCircle size={16} /> Open live demo
            </a>
          )}
          <Link href={contactHref(p.name)} className={`btn ${p.demoUrl ? "btn-secondary" : "btn-primary"}`}>
            {p.kind === "Custom build" ? "Discuss a build" : p.demoUrl ? "Book a walkthrough" : "Request a demo"}
          </Link>
          {p.url && (
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2 py-2.5 text-mist-300 hover:text-accent-cyan"
            >
              {p.url.replace("https://", "")} <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 card-glass rounded-3xl p-7 sm:p-10">
          <h2 className="font-display text-2xl text-mist-100">The problem</h2>
          <p className="mt-3 text-mist-300 leading-relaxed">{p.problem}</p>
          <h2 className="mt-8 font-display text-2xl text-mist-100">What it does</h2>
          <p className="mt-3 text-mist-300 leading-relaxed">{p.summary}</p>
        </div>
        <div className="lg:col-span-2 card-glass rounded-3xl p-7 sm:p-10">
          <h2 className="font-display text-2xl text-mist-100">What you get</h2>
          <ul className="mt-5 space-y-3">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-2.5 text-sm text-mist-200 leading-relaxed">
                <Check size={16} className="shrink-0 mt-0.5 text-accent-cyan" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <h2 className="font-display text-2xl text-mist-100">How it works</h2>
        <ol className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {p.steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-white/10 p-5">
              <span className="font-mono text-sm text-accent-cyan">{i + 1}</span>
              <h3 className="mt-2 font-display text-base text-mist-100">{s.title}</h3>
              <p className="mt-2 text-sm text-mist-400 leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 grid md:grid-cols-2 gap-10">
        <div className={p.proof ? "" : "md:col-span-2 max-w-3xl"}>
          <h2 className="font-display text-2xl text-mist-100">How to get it</h2>
          <p className="mt-3 text-mist-300 leading-relaxed">{p.delivery}</p>
        </div>
        {p.proof && (
          <div>
            <h2 className="font-display text-2xl text-mist-100">The experience behind it</h2>
            <p className="mt-3 text-mist-300 leading-relaxed">{p.proof.text}</p>
            <Link href={p.proof.href} className="mt-4 link-arrow">
              {p.proof.label} <ArrowUpRight size={15} />
            </Link>
          </div>
        )}
      </section>

      <BookCTA title={`Interested in ${p.name}?`} text="Book a free 30-minute call and I'll show you how it would work for your team." />
    </>
  );
}
