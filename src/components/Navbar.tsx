"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { products } from "@/data/products";

const productLinks = products.map((p) => ({ href: `/products/${p.slug}`, label: p.name, tagline: p.tagline }));

const links = [
  { href: "/offerings", label: "Offerings" },
  { href: "/training", label: "Training" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Insights" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const navLink = (href: string) =>
    `relative py-1 transition-colors hover:text-mist-100 ${isActive(href) ? "text-mist-100" : ""}`;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color] duration-300 border-b ${
        scrolled || open ? "bg-ink-950/80 backdrop-blur-xl border-white/[0.06]" : "bg-transparent border-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-display text-sm tracking-wide text-mist-100 flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-mist-100 flex items-center justify-center text-ink-950 font-bold text-xs">
            {profile.initials}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-mist-100">{profile.name}</span>
            <span className="hidden sm:inline text-[11px] text-mist-400">{profile.shortTitle}</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-7 text-sm text-mist-300">
          <Link href={links[0].href} className={navLink(links[0].href)} aria-current={isActive(links[0].href) ? "page" : undefined}>
            {links[0].label}
          </Link>
          <div className="relative group">
            <Link
              href="/products"
              className={`inline-flex items-center gap-1 ${navLink("/products")}`}
              aria-current={isActive("/products") ? "page" : undefined}
            >
              Products <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
            </Link>
            <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all absolute left-1/2 -translate-x-1/2 top-full pt-3">
              <div className="w-80 rounded-2xl border border-white/10 bg-ink-900/95 backdrop-blur-xl p-2 shadow-2xl shadow-black/50">
                {productLinks.map((l) => (
                  <Link key={l.href} href={l.href} className="block rounded-xl px-3.5 py-2.5 hover:bg-white/5">
                    <span className="block text-mist-100">{l.label}</span>
                    <span className="block text-xs text-mist-400 truncate">{l.tagline}</span>
                  </Link>
                ))}
                <Link
                  href="/products"
                  className="mt-1 flex items-center justify-between rounded-xl border-t border-white/5 px-3.5 py-2.5 text-xs text-accent-cyan hover:bg-white/5"
                >
                  All products, demos and docs <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
          {links.slice(1).map((l) => (
            <Link key={l.href} href={l.href} className={navLink(l.href)} aria-current={isActive(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact#proposal" className="btn btn-primary py-2 px-4">
            Get a proposal
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden -mr-2 p-2 text-mist-200"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-white/5 px-6 pt-2 pb-6 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <ul className="flex flex-col text-base text-mist-200">
            {[links[0], { href: "/products", label: "Products" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block py-3 border-b border-white/5">
                  {l.label}
                </Link>
              </li>
            ))}
            {productLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block py-2.5 pl-4 text-sm text-mist-400 border-b border-white/5">
                  {l.label}
                </Link>
              </li>
            ))}
            {links.slice(1).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block py-3 border-b border-white/5">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact#proposal" className="mt-6 btn btn-lg btn-primary w-full">
            Get a proposal in 48 hours
          </Link>
        </div>
      )}
    </header>
  );
}
