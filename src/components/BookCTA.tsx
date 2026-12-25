import Link from "next/link";
import { ArrowRight, Linkedin, Mail, MessageCircle } from "lucide-react";
import { profile } from "@/data/profile";

export default function BookCTA({
  title = "See which product fits your team.",
  text = "Book a free 30-minute demo. If none of them is the right fit, I'll tell you.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-900 px-8 py-16 sm:px-16 sm:py-20">
        <div
          aria-hidden
          className="absolute inset-0 bg-grid-pattern bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_80%_at_100%_0%,black,transparent)]"
        />
        <div
          aria-hidden
          className="absolute -top-40 -right-20 w-[520px] h-[420px] bg-glow-radial from-accent-cyan/[0.14] to-transparent blur-3xl"
        />
        <div className="relative grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">Book a demo</p>
            <h2 className="mt-4 font-display text-3xl sm:text-[2.75rem] leading-[1.1] text-mist-100 font-medium tracking-[-0.02em]">
              {title}
            </h2>
            <p className="mt-5 text-mist-400 max-w-xl leading-relaxed">{text}</p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
            <Link href="/contact#demo" className="btn btn-lg btn-primary group w-full sm:w-auto">
              Book a demo
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <div className="flex flex-wrap gap-2 lg:justify-end">
              <a href={`mailto:${profile.email}`} className="btn btn-secondary" aria-label={`Email ${profile.email}`}>
                <Mail size={15} /> Email
              </a>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <MessageCircle size={15} /> WhatsApp
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <Linkedin size={15} /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
