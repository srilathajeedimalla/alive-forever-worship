import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/src/components/PageBanner";
import Reveal from "@/src/components/Reveal";
import { ArrowRightIcon, CalendarIcon, PhoneIcon } from "@/src/components/Icons";
import { CHURCH_INFO } from "@/src/lib/church-data";

export const metadata: Metadata = {
  title: "Events & Announcements",
  description:
    "Stay informed about special services, seasonal gatherings, and church notices at Alive Forever Worship Center in Vijayawada.",
};

export default function EventsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Church Calendar"
        title="Events & Announcements"
        description="Upcoming special services, prayer gatherings, and community notices from Alive Forever Worship Center."
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="scale">
            <div className="rounded-3xl border border-border-warm bg-white p-8 text-center shadow-sm sm:p-12">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-linen text-burgundy">
                <CalendarIcon className="h-7 w-7" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-bold text-espresso sm:text-3xl">
                Upcoming Programme Dates Coming Soon
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-foreground/85 sm:text-base">
                Confirmed dates for upcoming special services and community
                gatherings are shared directly by church leadership. Reach out
                by phone or our visit form for this week&apos;s schedule.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-burgundy-dark"
                >
                  Ask About Upcoming Events
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <a
                  href={CHURCH_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border-warm bg-linen px-6 py-3 text-sm font-semibold text-espresso transition-colors hover:bg-border-warm/50"
                >
                  <PhoneIcon className="h-4 w-4 text-burgundy" />
                  Call {CHURCH_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
