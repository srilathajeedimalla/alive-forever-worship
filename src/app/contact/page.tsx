import type { Metadata } from "next";
import PageBanner from "@/src/components/PageBanner";
import Reveal from "@/src/components/Reveal";
import SectionHeading from "@/src/components/SectionHeading";
import ContactForm from "@/src/components/ContactForm";
import {
  ClockIcon,
  ExternalLinkIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/src/components/Icons";
import { CHURCH_INFO } from "@/src/lib/church-data";

export const metadata: Metadata = {
  title: "Contact & Visit",
  description:
    "Visit Alive Forever Worship Center in Christurajupuram, Vijayawada. Address, phone, listed hours, directions, and visitor enquiry form.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Visit & Connect"
        title="Plan Your Visit"
        description="We would love to welcome you in person in Christurajupuram, Vijayawada. Call to confirm service timings or send a quick note below."
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-5">
              <div className="space-y-6 rounded-3xl bg-espresso p-7 text-stone-200 shadow-xl sm:p-9">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
                    Sanctuary Location
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-bold text-white">
                    {CHURCH_INFO.name}
                  </h2>
                </div>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" />
                    <address className="not-italic leading-relaxed">
                      {CHURCH_INFO.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>

                  <div className="flex items-start gap-3">
                    <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" />
                    <div>
                      <p className="font-semibold text-white">Phone</p>
                      <a
                        href={CHURCH_INFO.phoneHref}
                        className="mt-0.5 inline-block font-semibold text-gold-light hover:text-white"
                      >
                        {CHURCH_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" />
                    <div className="space-y-1">
                      <p className="font-semibold text-white">Listed Hours</p>
                      {CHURCH_INFO.publicListingHours.map((item) => (
                        <p key={item.days}>
                          <span className="text-white">{item.days}:</span>{" "}
                          {item.hours}
                        </p>
                      ))}
                      <p className="pt-1 text-xs text-stone-400">
                        {CHURCH_INFO.listingNotes.hoursNote}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={CHURCH_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-light px-5 py-3 text-sm font-semibold text-espresso transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
                >
                  Open Google Maps
                  <ExternalLinkIcon className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            <Reveal direction="right" delayMs={100} className="lg:col-span-7">
              <div className="rounded-3xl border border-border-warm bg-white p-7 shadow-sm sm:p-10">
                <SectionHeading
                  eyebrow="Say Hello"
                  title="Send a Visit or Prayer Enquiry"
                  description="Let us know when you plan to attend, ask about service timings, or share a prayer request."
                />
                <div className="mt-7">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
