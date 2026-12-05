export default function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-grid-pattern bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_80%_at_20%_0%,black,transparent)]"
      />
      <div
        aria-hidden
        className="absolute -top-56 left-[5%] w-[640px] h-[520px] rounded-full bg-glow-radial from-accent-cyan/[0.10] via-accent-blue/[0.05] to-transparent blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-14 sm:pt-28 sm:pb-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 font-display text-4xl sm:text-[3.4rem] font-medium tracking-[-0.03em] text-mist-100 max-w-3xl leading-[1.06]">
          {title}
        </h1>
        {description && <p className="mt-6 max-w-2xl text-lg text-mist-300 leading-relaxed">{description}</p>}
      </div>
    </section>
  );
}
