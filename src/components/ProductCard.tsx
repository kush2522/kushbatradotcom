import Link from "next/link";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import type { Product } from "@/data/products";
import { contactHref } from "@/data/topics";
import ProductIcon from "./ProductIcon";

export default function ProductCard({ p, className = "" }: { p: Product; className?: string }) {
  return (
    <div className={`card-glass rounded-3xl p-7 flex flex-col hover:border-white/15 transition-colors ${className}`}>
      <div className="flex items-center justify-between gap-4">
        <ProductIcon icon={p.icon} />
        <span className="inline-flex items-center gap-2 font-mono text-[11px] text-mist-300">
          {p.kind === "Live product" && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
          {p.kind}
        </span>
      </div>
      <Link href={`/products/${p.slug}`} className="group mt-6">
        <h3 className="font-display text-xl text-mist-100 group-hover:text-accent-cyan transition-colors">{p.name}</h3>
        <p className="mt-1.5 text-mist-300">{p.tagline}</p>
      </Link>
      <p className="mt-3 text-sm text-mist-400 leading-relaxed flex-1">{p.summary}</p>
      <div className="mt-7 flex flex-wrap items-center gap-2">
        {p.demoUrl ? (
          <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <PlayCircle size={15} /> Live demo
          </a>
        ) : (
          <Link href={contactHref(p.name)} className="btn btn-secondary" aria-label={`Talk about ${p.name}`}>
            {p.kind === "Custom build" ? "Discuss a build" : "Request a demo"}
          </Link>
        )}
        <Link href={`/products/${p.slug}`} className="btn text-mist-300 hover:text-accent-cyan px-3" aria-label={`${p.name} details`}>
          Details <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
