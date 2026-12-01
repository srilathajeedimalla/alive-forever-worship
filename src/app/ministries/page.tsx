import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/src/components/PageBanner";
import Reveal from "@/src/components/Reveal";
import SectionHeading from "@/src/components/SectionHeading";
import { ArrowRightIcon } from "@/src/components/Icons";
import { MINISTRY_AREAS } from "@/src/lib/church-data";

export const metadata: Metadata = {
  title: "Ministries",
  description:
    "Explore worship, prayer, youth, and family community care at Alive Forever Worship Center in Vijayawada.",
};

export default function MinistriesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Ministries"
        title="Serving & Growing Together"
        description="Spaces for worship, prayer, and family fellowship in Christurajupuram, Vijayawada."
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Fellowship Areas"
              title="How We Care & Serve"
              description="Connect with our church team to learn about current ministry gatherings and ways to get involved."
            />
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-burgundy px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-burgundy-dark md:self-auto"
            >
              Enquire About Ministries
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {MINISTRY_AREAS.map((ministry, idx) => (
              <Reveal key={ministry.id} delayMs={idx * 90}>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-border-warm bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-md">
                  <div>
                    <span className="font-serif text-2xl font-bold text-gold/85">
                      0{idx + 1}
                    </span>
                    <h2 className="mt-3 font-serif text-xl font-bold text-espresso">
                      {ministry.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                      {ministry.summary}
                    </p>
                  </div>
                  <p className="mt-6 border-t border-border-warm pt-4 text-xs leading-relaxed text-foreground/75">
                    {ministry.detail}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
