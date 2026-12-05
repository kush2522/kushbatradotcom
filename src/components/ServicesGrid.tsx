import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { offerings } from "@/data/products";
import OfferingIcon from "./OfferingIcon";

// Home-page offerings index: an editorial list rather than a wall of identical cards.
export default function ServicesGrid() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">Offerings</p>
            <h2 className="mt-4 font-display text-3xl sm:text-[2.6rem] leading-[1.1] text-mist-100 font-medium tracking-[-0.02em]">
              Seven capabilities, each with a demo.
            </h2>
            <p className="mt-4 text-mist-400 leading-relaxed">
              Built on work I&apos;ve already done at enterprise scale, and on live products you can open today.
            </p>
            <Link href="/offerings" className="mt-6 link-arrow">
              All offerings and demos <ArrowUpRight size={15} />
            </Link>

            <Link
              href="/training"
              className="group mt-10 block rounded-2xl border border-dashed border-white/15 p-5 hover:border-accent-violet/40 transition-colors"
            >
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-violet">
                <GraduationCap size={14} /> Also: training
              </span>
              <span className="mt-2 block text-sm text-mist-300 leading-relaxed">
                Hands-on workshops on AI coding agents, production RAG, GenAI leadership and secure AI.
              </span>
            </Link>
          </div>
        </div>

        <ol className="lg:col-span-8 border-t border-white/[0.08]">
          {offerings.map((o, i) => (
            <li key={o.slug} className="border-b border-white/[0.08]">
              <Link
                href={`/offerings#${o.slug}`}
                className="group grid grid-cols-[auto_1fr_auto] items-start gap-5 py-6 sm:py-7 -mx-4 px-4 rounded-xl hover:bg-white/[0.025] transition-colors"
              >
                <span className="flex items-center gap-4">
                  <span className="hidden sm:block font-mono text-xs text-mist-400 w-5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <OfferingIcon icon={o.icon} />
                </span>
                <span>
                  <span className="block font-display text-lg sm:text-xl text-mist-100 group-hover:text-accent-cyan transition-colors">
                    {o.title}
                  </span>
                  <span className="mt-1.5 block text-sm text-mist-400 leading-relaxed max-w-xl">{o.getting}</span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="mt-1 text-mist-400 group-hover:text-accent-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
