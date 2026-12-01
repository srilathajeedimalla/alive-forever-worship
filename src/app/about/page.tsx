import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/src/components/PageBanner";
import Reveal from "@/src/components/Reveal";
import SectionHeading from "@/src/components/SectionHeading";
import { ArrowRightIcon } from "@/src/components/Icons";
import { ABOUT_CHAPTERS, CHURCH_INFO } from "@/src/lib/church-data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Alive Forever Worship Center in Christurajupuram, Vijayawada — our local congregation, community setting, and pastoral heart.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="Who We Are"
        title={`About ${CHURCH_INFO.name}`}
        description="A local Christian congregation rooted in Christurajupuram, Vijayawada, Andhra Pradesh."
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-5">
              <div className="rounded-3xl border border-border-warm bg-linen p-8 text-center sm:p-10">
                <div className="mx-auto inline-flex rounded-full border border-border-warm bg-white p-4 shadow-sm">
                  <Image
                    src="/logo/alive-forever-logo.svg"
                    alt={`${CHURCH_INFO.name} emblem`}
                    width={120}
                    height={120}
                    className="h-28 w-28"
                  />
                </div>
                <h2 className="mt-6 font-serif text-2xl font-bold text-espresso">
                  {CHURCH_INFO.name}
                </h2>
                <p className="mt-2 text-sm text-foreground/80">
                  Christurajupuram · Vijayawada, Andhra Pradesh
                </p>
                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-burgundy-dark"
                  >
                    Connect With Us
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <div className="space-y-6 lg:col-span-7">
              <SectionHeading
                eyebrow="Our Story & Heart"
                title="A Church Community in Vijayawada"
                description="Sharing authentic worship, prayer, and hospitality in a peaceful local setting."
              />

              <div className="space-y-4">
                {ABOUT_CHAPTERS.map((chapter, idx) => (
                  <Reveal key={chapter.label} delayMs={idx * 90}>
                    <article className="rounded-2xl border border-border-warm bg-white p-6 transition-all duration-200 hover:border-gold">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-accessible">
                        {chapter.label}
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl font-bold text-espresso">
                        {chapter.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                        {chapter.body}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
