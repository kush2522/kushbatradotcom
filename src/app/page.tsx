import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import CaseStudyCard from "@/components/CaseStudyCard";
import ProductGrid from "@/components/ProductGrid";
import BookCTA from "@/components/BookCTA";
import { caseStudies, processSteps } from "@/data/content";
import { blogPosts } from "@/data/blog";
import { mainProducts } from "@/data/products";

const differentiators = [
  {
    title: "I've done it at scale, in a regulated bank",
    text: "30,000+ users on AI coding agents and 50,000+ repositories under AI review, with Risk, Cyber and Model Risk signing off.",
  },
  {
    title: "Engineering and operations first",
    text: "Sixteen years of SRE, platform and cloud work. I care about evals, telemetry, rollback and cost as much as models.",
  },
  {
    title: "Vendor-neutral",
    text: "Anthropic, OpenAI, Google and open-weight models, side by side. The choice follows your constraints.",
  },
  {
    title: "You own what gets built",
    text: "Your engineers get the runbooks and dashboards, and can run it without me.",
  },
];

export const metadata: Metadata = { alternates: { canonical: "/" } };

const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });

export default function Home() {
  return (
    <>
      <Hero />

      <section id="products" className="scroll-mt-20 mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Products"
          title="What I build."
          description="Try the live ones now. The rest are set up in your environment or built around your systems."
          link={{ href: "/products", label: "All products" }}
        />
        <ProductGrid items={mainProducts} />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Track record"
          title="Built on work done at scale."
          description="I led these programs at Capital One and Paytm. The products draw on what they taught me."
          link={{ href: "/case-studies", label: "All case studies" }}
        />
        <div className="grid md:grid-cols-2 gap-5">
          {caseStudies.map((cs) => (
            <CaseStudyCard key={cs.slug} cs={cs} />
          ))}
        </div>
      </section>

      <section className="relative border-y border-white/[0.06] bg-ink-900/40">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow">Why me</p>
            <blockquote className="mt-6 font-display text-3xl sm:text-4xl leading-[1.15] tracking-[-0.02em] text-mist-100">
              &ldquo;GenAI is an engineering and operations problem first, and a model problem second.&rdquo;
            </blockquote>
            <p className="mt-6 text-mist-400 leading-relaxed">
              Products from someone who has carried the pager, sat in the risk committee and owned the cloud bill.
            </p>
            <Link href="/about" className="mt-6 link-arrow">
              My background <ArrowUpRight size={15} />
            </Link>
          </div>
          <ol className="lg:col-span-7 grid sm:grid-cols-2 gap-x-10 gap-y-10">
            {differentiators.map((d, i) => (
              <li key={d.title} className="border-t border-white/10 pt-6">
                <span className="font-mono text-xs text-accent-cyan">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-lg text-mist-100 leading-snug">{d.title}</h3>
                <p className="mt-2 text-sm text-mist-400 leading-relaxed">{d.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <SectionHeading eyebrow="How it works" title="From demo to running in your team." />
        <ol className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <span aria-hidden className="hidden lg:block absolute left-0 right-0 top-[11px] h-px bg-gradient-to-r from-accent-cyan/60 via-white/10 to-transparent" />
          {processSteps.map((p) => (
            <li key={p.step} className="relative">
              <span className="relative z-10 inline-flex h-6 items-center rounded-full border border-accent-cyan/40 bg-ink-950 px-2.5 font-mono text-[11px] text-accent-cyan">
                {p.step}
              </span>
              <h3 className="mt-5 font-display text-lg text-mist-100">{p.title}</h3>
              <p className="mt-2 text-sm text-mist-400 leading-relaxed">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Insights"
          title="Field notes from building this at scale."
          link={{ href: "/blog", label: "All posts" }}
        />
        <div className="grid md:grid-cols-3 gap-5">
          {blogPosts.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group card-glass rounded-3xl p-7 flex flex-col hover:border-accent-cyan/30 transition-colors"
            >
              <span className="font-mono text-[11px] text-mist-400">
                {fmtDate(post.date)} · {post.readTime}
              </span>
              <h3 className="mt-4 font-display text-lg text-mist-100 leading-snug group-hover:text-accent-cyan transition-colors">
                {post.title}
              </h3>
              <p className="mt-3 text-sm text-mist-400 leading-relaxed flex-1 line-clamp-4">{post.excerpt}</p>
              <span className="mt-6 text-[11px] font-mono uppercase tracking-[0.15em] text-mist-400">{post.tags[0]}</span>
            </Link>
          ))}
        </div>
      </section>

      <BookCTA />
    </>
  );
}
