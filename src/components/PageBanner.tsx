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
    <section className="border-b border-navy/15 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">
          {eyebrow}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200">
          {description}
        </p>
      </div>
    </section>
  );
}
