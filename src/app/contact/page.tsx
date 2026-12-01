import type { Metadata } from "next";
import PageBanner from "@/src/components/PageBanner";
import SectionHeading from "@/src/components/SectionHeading";
import ContactForm from "@/src/components/ContactForm";
import ConfirmationNotice from "@/src/components/ConfirmationNotice";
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
    "Address, listed phone number, public listing hours, Google Maps search reference, and visitor enquiry form for Alive Forever Worship Center in Vijayawada.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Contact & Visit"
        title="Plan Your Visit"
        description="Connect with Alive Forever Worship Center in Christurajupuram, Vijayawada. Call ahead to confirm service timings or send an enquiry below."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <SectionHeading
                eyebrow="Church Details"
                title="Location & Contact Information"
              />

              <div className="space-y-5 rounded-2xl border border-border-subtle bg-surface-tint p-6">
                <div className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-logo-blue-accessible" />
                  <div className="text-sm">
                    <p className="font-semibold text-navy">Listed Address</p>
                    <address className="mt-1 not-italic leading-relaxed text-foreground/85">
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
                  <div className="text-sm">
                    <p className="font-semibold text-navy">Listed Phone</p>
                    <a
                      href={CHURCH_INFO.phoneHref}
                      className="mt-0.5 inline-block font-medium text-logo-blue-accessible hover:text-navy"
                    >
                      {CHURCH_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-logo-teal" />
                  <div className="text-sm">
                    <p className="font-semibold text-navy">
                      Public Listing Hours
                    </p>
                    <div className="mt-1 space-y-1 text-foreground/85">
                      {CHURCH_INFO.publicListingHours.map((item) => (
                        <p key={item.days}>
                          <span className="font-medium text-navy">
                            {item.days}:
                          </span>{" "}
                          {item.hours}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={CHURCH_INFO.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-logo-blue-accessible"
                  >
                    Find on Google Maps
                    <ExternalLinkIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <ConfirmationNotice
                title="Map Pin & Entrance Note"
                description={CHURCH_INFO.listingNotes.addressNote}
              />
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-xs sm:p-8">
                <SectionHeading
                  eyebrow="Visitor Enquiry"
                  title="Send a Message"
                  description="Share your contact details and any questions about visiting or upcoming worship services."
                />
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
