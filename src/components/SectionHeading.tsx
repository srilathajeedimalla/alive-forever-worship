interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";
  const eyebrowTone =
    tone === "dark" ? "text-gold-light" : "text-gold-accessible";
  const titleTone = tone === "dark" ? "text-white" : "text-espresso";
  const descTone = tone === "dark" ? "text-stone-300" : "text-foreground/80";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.18em] ${eyebrowTone}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-2.5 font-serif text-3xl font-bold tracking-tight sm:text-4xl ${titleTone}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-3.5 text-base leading-relaxed ${descTone}`}>
          {description}
        </p>
      )}
    </div>
  );
}
