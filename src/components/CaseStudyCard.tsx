import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/data/consulting";

export default function CaseStudyCard({ cs }: { cs: CaseStudy }) {
  return (
    <Link
      href={`/case-studies#${cs.slug}`}
      className="group card-glass rounded-3xl p-7 sm:p-8 flex flex-col hover:border-accent-cyan/30 transition-colors"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-mist-400">{cs.client}</span>
        <ArrowUpRight
          size={18}
          className="shrink-0 text-mist-400 group-hover:text-accent-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
        />
      </div>
      <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="font-display text-5xl sm:text-6xl tracking-tight text-gradient font-medium">{cs.metric}</span>
        <span className="text-sm text-mist-400 max-w-[16rem] leading-snug">{cs.metricLabel}</span>
      </div>
      <h3 className="mt-7 font-display text-xl text-mist-100 leading-snug">{cs.title}</h3>
      <p className="mt-3 text-sm text-mist-400 leading-relaxed line-clamp-3 flex-1">{cs.challenge}</p>
      <div className="mt-6 flex flex-wrap gap-1.5">
        {cs.tags.map((t) => (
          <span key={t} className="text-[11px] text-mist-400 border border-white/[0.08] rounded-full px-2.5 py-1">
            {t}
          </span>
        ))}
      </div>
    </Link>
  );
}
