import Link from "next/link";
import { Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { products } from "@/data/products";

const cols = [
  {
    title: "Work with me",
    links: [
      { href: "/offerings", label: "Offerings" },
      { href: "/services", label: "Services" },
      { href: "/training", label: "Training" },
      { href: "/case-studies", label: "Case studies" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Products",
    links: products.map((p) => ({ href: `/products/${p.slug}`, label: p.name })),
  },
  {
    title: "More",
    links: [
      { href: "/blog", label: "Insights" },
      { href: "/about", label: "About" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] mt-12 pb-24 md:pb-0">
      <div className="mx-auto max-w-6xl px-6 py-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-12 text-sm">
        <div className="sm:col-span-2 lg:col-span-6">
          <Link href="/" className="inline-flex items-center gap-2.5 font-display text-mist-100">
            <span className="w-8 h-8 rounded-lg bg-mist-100 flex items-center justify-center text-ink-950 font-bold text-xs">
              {profile.initials}
            </span>
            {profile.name}
          </Link>
          <p className="mt-5 text-mist-400 max-w-sm leading-relaxed">
            Advisory, implementation and training for enterprises putting generative AI into production.
          </p>
          <div className="mt-6 flex gap-2">
            {[
              { href: `mailto:${profile.email}`, label: "Email", icon: Mail },
              { href: `tel:${profile.phoneHref}`, label: "Phone", icon: Phone },
              { href: profile.whatsapp, label: "WhatsApp", icon: MessageCircle },
              { href: profile.linkedin, label: "LinkedIn", icon: Linkedin },
            ].map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-mist-300 hover:text-accent-cyan hover:border-accent-cyan/40 transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title} className="lg:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist-400">{c.title}</p>
            <ul className="mt-4 space-y-2.5">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-mist-300 hover:text-accent-cyan transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-6 py-6 text-xs text-mist-400 flex flex-wrap justify-between gap-2">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>{profile.location}</span>
        </div>
      </div>
    </footer>
  );
}
