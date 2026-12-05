import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  link,
  className = "mb-12",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  link?: { href: string; label: string };
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-6 ${className}`}>
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-4 font-display text-3xl sm:text-[2.6rem] leading-[1.1] text-mist-100 font-medium tracking-[-0.02em]">
          {title}
        </h2>
        {description && <p className="mt-4 text-mist-400 leading-relaxed">{description}</p>}
      </div>
      {link && (
        <Link href={link.href} className="link-arrow">
          {link.label} <ArrowUpRight size={15} />
        </Link>
      )}
    </div>
  );
}
