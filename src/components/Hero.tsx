import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { mainProducts } from "@/data/products";
import { profile } from "@/data/profile";
import ProductIcon from "./ProductIcon";

const logos = ["Capital One", "Paytm", "Telia Group", "Huawei", "Ericsson"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-grid-pattern bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_0%,black,transparent)]"
      />
      <div
        aria-hidden
        className="absolute -top-56 left-[10%] w-[760px] h-[620px] rounded-full bg-glow-radial from-accent-cyan/[0.12] via-accent-blue/[0.06] to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-16 sm:pt-24 lg:pt-28 grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
        <div className="lg:col-span-7">
          <h1 className="font-display text-[2.6rem] leading-[1.04] sm:text-[3.4rem] lg:text-[3.6rem] font-medium tracking-[-0.03em] text-mist-100">
            AI and platform products,{" "}
            <span className="text-gradient">built for production.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg text-mist-300 leading-relaxed">{profile.subhead}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="/products" className="btn btn-lg btn-primary group">
              See the products
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/contact#demo" className="btn btn-lg btn-secondary">
              Book a demo
            </Link>
          </div>
        </div>

        <aside className="lg:col-span-5" aria-label="Products">
          <ul className="rounded-3xl border border-white/10 bg-ink-900/80 backdrop-blur-sm shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] p-2">
            {mainProducts.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/products/${p.slug}`}
                  className="group flex items-center gap-4 rounded-2xl px-4 py-2.5 hover:bg-white/[0.04] transition-colors"
                >
                  <ProductIcon icon={p.icon} size={18} />
                  <span className="flex-1 leading-tight">
                    <span className="block text-mist-100 group-hover:text-accent-cyan transition-colors">{p.name}</span>
                    <span className="mt-1 block text-xs text-mist-400">{p.kind}</span>
                  </span>
                  <ArrowUpRight size={16} className="shrink-0 text-mist-400 group-hover:text-accent-cyan transition-colors" />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pb-20">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 border-t border-white/[0.07] pt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist-400 shrink-0">
            16 years building platforms for
          </p>
          <ul className="flex flex-wrap gap-x-9 gap-y-2 font-display text-lg text-mist-300/70">
            {logos.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
