import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { profile, stats } from "@/data/profile";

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
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] pl-2.5 pr-4 py-1.5 text-xs text-mist-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-cyan" />
            </span>
            {profile.availability}
          </p>

          <h1 className="mt-8 font-display text-[2.6rem] leading-[1.04] sm:text-[3.4rem] lg:text-[3.6rem] font-medium tracking-[-0.03em] text-mist-100">
            AI strategy, agents and delivery,{" "}
            <span className="text-gradient">governed for production.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg text-mist-300 leading-relaxed">{profile.subhead}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="/contact#proposal" className="btn btn-lg btn-primary group">
              Get a proposal in 48 hours
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/case-studies" className="btn btn-lg btn-secondary">
              See the results
            </Link>
          </div>
        </div>

        <aside className="lg:col-span-5" aria-label="Track record">
          <div className="relative rounded-3xl border border-white/10 bg-ink-900/80 backdrop-blur-sm shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist-400">Track record</span>
              <span className="font-mono text-[11px] text-mist-400">2010 — 2026</span>
            </div>
            <dl className="grid grid-cols-2">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`px-6 py-6 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b" : ""} border-white/[0.07]`}
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl sm:text-[2.1rem] font-medium tracking-tight text-mist-100">
                    {s.value}
                  </dd>
                  <dd className="mt-2 text-xs text-mist-400 leading-snug">{s.label}</dd>
                </div>
              ))}
            </dl>
            <Link
              href="/about"
              className="group flex items-center justify-between gap-4 border-t border-white/[0.07] px-6 py-4 hover:bg-white/[0.02] transition-colors rounded-b-3xl"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mist-100 font-display text-xs font-bold text-ink-950">
                  {profile.initials}
                </span>
                <span className="text-sm leading-tight">
                  <span className="block text-mist-100">{profile.name}</span>
                  <span className="block text-xs text-mist-400">Former Director, GenAI &amp; Engineering, Capital One</span>
                </span>
              </span>
              <ArrowUpRight size={16} className="shrink-0 text-mist-400 group-hover:text-accent-cyan transition-colors" />
            </Link>
          </div>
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
