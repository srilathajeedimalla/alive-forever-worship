import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/src/components/PageBanner";
import SectionHeading from "@/src/components/SectionHeading";
import ConfirmationNotice from "@/src/components/ConfirmationNotice";
import {
  ArrowRightIcon,
  ClockIcon,
  ExternalLinkIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/src/components/Icons";
import { CHURCH_INFO } from "@/src/lib/church-data";

export const metadata: Metadata = {
  title: "Worship Services",
  description:
    "Worship service information, public listing hours, visitor guidance, and directions to Alive Forever Worship Center in Christurajupuram, Vijayawada.",
};

const VISITOR_GUIDE = [
  {
    title: "Location Access",
    description:
      "The church meets on the First Floor of Yah Elegance, Door No. 53-4-46/1, directly opposite RP Towers in Christurajupuram.",
  },
  {
    title: "Confirming Gathering Times",
    description:
      "Because exact Sunday worship and midweek prayer start times are awaiting final church confirmation, we recommend calling ahead before visiting.",
  },
  {
    title: "Welcoming Atmosphere",
    description:
      "Public reviews describe the congregation setting as peaceful and welcoming for first-time guests and local families.",
  },
] as const;

export default function WorshipServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Gather With Us"
        title="Worship Services & Visiting Information"
        description="Find our location in Christurajupuram, Vijayawada, review listed opening hours, and confirm service timings directly before attending."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <SectionHeading
                eyebrow="Schedule"
                title="Listed Hours"
                description="Public listing hours for Alive Forever Church / Alive Forever Worship Center are shown below while confirmed Sunday and midweek service timings are finalized."
              />

              <div className="rounded-2xl border border-border-subtle bg-surface-tint p-6">
                <div className="flex items-center gap-2.5 text-navy">
                  <ClockIcon className="h-5 w-5 text-logo-teal" />
                  <h3 className="font-serif text-lg font-bold">
                    Weekly Listing Hours
                  </h3>
                </div>
                <dl className="mt-4 divide-y divide-border-subtle text-sm">
                  {CHURCH_INFO.publicListingHours.map((entry) => (
                    <div
                      key={entry.days}
                      className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                    >
                      <dt className="font-medium text-navy">{entry.days}</dt>
                      <dd className="font-semibold text-logo-blue-accessible">
                        {entry.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <ConfirmationNotice
                title="Verify Service Start Times"
                description={CHURCH_INFO.listingNotes.hoursNote}
              />
            </div>

            <div className="space-y-6 lg:col-span-6">
              <SectionHeading
                eyebrow="Directions"
                title="Finding Yah Elegance, Christurajupuram"
              />

              <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-xs sm:p-7">
                <div className="space-y-4 text-sm text-foreground/85">
                  <div className="flex items-start gap-3">
                    <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-logo-blue-accessible" />
                    <div>
                      <p className="font-semibold text-navy">Church Address</p>
                      <address className="mt-1 not-italic leading-relaxed">
                        {CHURCH_INFO.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-logo-blue-accessible" />
                    <div>
                      <p className="font-semibold text-navy">Listed Phone</p>
                      <a
                        href={CHURCH_INFO.phoneHref}
                        className="mt-0.5 inline-block font-medium text-logo-blue-accessible hover:text-navy"
                      >
                        {CHURCH_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-foreground/75">
                  {CHURCH_INFO.listingNotes.addressNote}
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={CHURCH_INFO.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-logo-blue-accessible px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy"
                  >
                    Search on Google Maps
                    <ExternalLinkIcon className="h-4 w-4" />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy/25 px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint"
                  >
                    Plan Your Visit
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border-subtle bg-surface-tint py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="First-Time Visitors"
            title="What to Expect"
            description="Practical guidance for guests visiting Alive Forever Worship Center for the first time."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VISITOR_GUIDE.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border-subtle bg-white p-6"
              >
                <h3 className="font-serif text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-foreground/85">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
