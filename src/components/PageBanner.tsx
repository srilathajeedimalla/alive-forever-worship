interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function PageBanner({
  eyebrow,
  title,
  description,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-walnut bg-espresso text-white">
      <div
        aria-hidden="true"
        className="animate-gentle-drift pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-burgundy/40 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <p className="animate-hero-enter text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
          {eyebrow}
        </p>
        <h1 className="animate-hero-enter-delay-1 mt-3 max-w-3xl font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="animate-hero-enter-delay-2 mt-4 max-w-2xl text-base leading-relaxed text-stone-200 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
