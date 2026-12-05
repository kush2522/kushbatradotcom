import Link from "next/link";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import type { Product } from "@/data/products";
import { contactHref } from "@/data/topics";

export default function ProductCard({ p }: { p: Product }) {
  const live = p.status === "Live";
  return (
    <div className="card-glass rounded-3xl p-7 sm:p-8 flex flex-col hover:border-white/15 transition-colors">
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] text-mist-300">
          <span className={`h-1.5 w-1.5 rounded-full ${live ? "bg-emerald-400" : "bg-accent-amber"}`} />
          {p.status}
        </span>
        <span className="font-mono text-[11px] text-mist-400 truncate">{p.url.replace("https://", "")}</span>
      </div>
      <Link href={`/products/${p.slug}`} className="group mt-6">
        <h3 className="font-display text-2xl text-mist-100 group-hover:text-accent-cyan transition-colors">{p.name}</h3>
        <p className="mt-1.5 text-mist-300">{p.tagline}</p>
      </Link>
      <p className="mt-3 text-sm text-mist-400 leading-relaxed flex-1">{p.summary}</p>
      <div className="mt-7 flex flex-wrap items-center gap-2">
        <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          <PlayCircle size={15} /> Live demo
        </a>
        {!live && (
          <Link href={contactHref("Product demo or access request")} className="btn btn-secondary">
            Request access
          </Link>
        )}
        <Link href={`/products/${p.slug}`} className="btn text-mist-300 hover:text-accent-cyan px-3">
          Docs &amp; details <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
