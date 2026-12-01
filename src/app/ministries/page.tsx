import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/src/components/PageBanner";
import SectionHeading from "@/src/components/SectionHeading";
import ConfirmationNotice from "@/src/components/ConfirmationNotice";
import { ArrowRightIcon } from "@/src/components/Icons";
import { MINISTRY_PLACEHOLDERS } from "@/src/lib/church-data";

export const metadata: Metadata = {
  title: "Ministries",
  description:
    "Ministry areas and community programmes at Alive Forever Worship Center in Vijayawada, prepared for church-confirmed descriptions and schedules.",
};

export default function MinistriesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Ministries"
        title="Serving & Growing Together"
        description="Confirmed ministries, fellowship groups, and community activities with church-approved descriptions and photographs."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Ministry Directory"
              title="Confirmed Ministries & Activities"
              description="Each ministry card below is structured to feature church-approved descriptions, meeting schedules, and coordinator contact details once supplied."
            />
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-navy/25 px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint md:self-auto"
            >
              Enquire About Serving
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {MINISTRY_PLACEHOLDERS.map((ministry) => (
              <article
                key={ministry.title}
                className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-tint p-6"
              >
                <div>
                  <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-logo-blue-accessible">
                    {ministry.status}
                  </span>
                  <h2 className="mt-3 font-serif text-xl font-bold text-navy">
                    {ministry.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-foreground/85">
                    {ministry.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <ConfirmationNotice
              title="Content & Photography Policy"
              description="Only ministries, weekly activities, and photographs directly supplied or approved by Alive Forever Worship Center will be published in this directory."
            />
          </div>
        </div>
      </section>
    </>
  );
}
