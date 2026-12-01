import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/src/components/PageBanner";
import Reveal from "@/src/components/Reveal";
import SectionHeading from "@/src/components/SectionHeading";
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
    "Worship services, listed weekly hours, directions to Yah Elegance in Christurajupuram, and first-time visitor guidance.",
};

const VISITOR_STEPS = [
  {
    step: "01",
    title: "Confirm Timing",
    description:
      "Call +91 81068 04500 ahead of your visit to confirm exact Sunday and midweek worship start times.",
  },
  {
    step: "02",
    title: "Arrive at Yah Elegance",
    description:
      "Find us on the First Floor of Yah Elegance, Door No. 53-4-46/1, directly opposite RP Towers in Christurajupuram.",
  },
  {
    step: "03",
    title: "Worship in Peace",
    description:
      "Settle into a calm, welcoming sanctuary atmosphere with local families and fellow believers in Vijayawada.",
  },
] as const;

export default function WorshipServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Worship & Gatherings"
        title="Worship Services & Directions"
        description="Everything you need to visit Alive Forever Worship Center in Christurajupuram, Vijayawada."
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-6">
              <SectionHeading
                eyebrow="Weekly Schedule"
                title="Listed Church Hours"
                description={CHURCH_INFO.listingNotes.hoursNote}
              />

              <div className="mt-7 rounded-3xl border border-border-warm bg-white p-6 shadow-xs sm:p-8">
                <div className="flex items-center gap-2.5 text-espresso">
                  <ClockIcon className="h-5 w-5 text-gold-accessible" />
                  <h3 className="font-serif text-xl font-bold">
                    Public Listing Hours
                  </h3>
                </div>
                <dl className="mt-5 divide-y divide-border-warm text-sm">
                  {CHURCH_INFO.publicListingHours.map((entry) => (
                    <div
                      key={entry.days}
                      className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
                    >
                      <dt className="font-medium text-espresso">{entry.days}</dt>
                      <dd className="font-semibold text-burgundy">
                        {entry.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal direction="right" delayMs={100} className="lg:col-span-6">
              <SectionHeading
                eyebrow="Directions"
                title="Christurajupuram, Vijayawada"
                description={CHURCH_INFO.listingNotes.addressNote}
              />

              <div className="mt-7 rounded-3xl border border-border-warm bg-linen p-6 sm:p-8">
                <div className="space-y-4 text-sm text-foreground/85">
                  <div className="flex items-start gap-3">
                    <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                    <address className="not-italic leading-relaxed">
                      {CHURCH_INFO.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>

                  <div className="flex items-center gap-3">
                    <PhoneIcon className="h-5 w-5 shrink-0 text-burgundy" />
                    <a
                      href={CHURCH_INFO.phoneHref}
                      className="font-semibold text-burgundy hover:text-espresso"
                    >
                      {CHURCH_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={CHURCH_INFO.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-burgundy-dark"
                  >
                    Search on Google Maps
                    <ExternalLinkIcon className="h-4 w-4" />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border-warm bg-white px-6 py-3 text-sm font-semibold text-espresso transition-colors hover:bg-background"
                  >
                    Plan Your Visit
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-border-warm bg-linen py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="First Visit"
            title="Your Visit Step by Step"
            description="A simple path for guests attending Alive Forever Worship Center for the first time."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VISITOR_STEPS.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 90}>
                <div className="h-full rounded-3xl border border-border-warm bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold">
                  <span className="font-serif text-3xl font-bold text-gold/85">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-bold text-espresso">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-foreground/80">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
