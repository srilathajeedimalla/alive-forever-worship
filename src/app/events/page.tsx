import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/src/components/PageBanner";
import SectionHeading from "@/src/components/SectionHeading";
import ConfirmationNotice from "@/src/components/ConfirmationNotice";
import { ArrowRightIcon, CalendarIcon, PhoneIcon } from "@/src/components/Icons";
import { CHURCH_INFO } from "@/src/lib/church-data";

export const metadata: Metadata = {
  title: "Events & Announcements",
  description:
    "Upcoming church programmes, special services, and community notices for Alive Forever Worship Center in Vijayawada.",
};

export default function EventsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Events & Announcements"
        title="Upcoming Programmes & Notices"
        description="Special worship gatherings, seasonal services, and church notices with confirmed dates and contact details."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Calendar"
                title="Current Announcements"
              />

              <div
                role="status"
                className="mt-6 rounded-2xl border border-dashed border-border-subtle bg-surface-tint p-8 text-center sm:p-10"
              >
                <CalendarIcon className="mx-auto h-10 w-10 text-logo-blue-accessible" />
                <h3 className="mt-4 font-serif text-xl font-bold text-navy">
                  Upcoming Event Dates Awaiting Confirmation
                </h3>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-foreground/85">
                  No special event dates have been published yet. Once church
                  leadership confirms upcoming programmes, dates, and
                  registration details, they will appear here.
                </p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-logo-blue-accessible px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy"
                  >
                    Ask About Upcoming Events
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <a
                    href={CHURCH_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy/25 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint"
                  >
                    <PhoneIcon className="h-4 w-4" />
                    Call {CHURCH_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <ConfirmationNotice
                title="Verified Schedule Policy"
                description="To prevent visitors from seeing outdated or unverified event times, announcements are published only after confirmation from Alive Forever Worship Center."
              />

              <div className="rounded-2xl border border-border-subtle bg-white p-6">
                <h3 className="font-serif text-lg font-bold text-navy">
                  Regular Listed Hours
                </h3>
                <p className="mt-2 text-sm text-foreground/85">
                  View our public listing hours and location details on the{" "}
                  <Link
                    href="/worship-services"
                    className="font-semibold text-logo-blue-accessible underline underline-offset-4 hover:text-navy"
                  >
                    Worship Services
                  </Link>{" "}
                  page.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
