import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/src/components/PageBanner";
import SectionHeading from "@/src/components/SectionHeading";
import ConfirmationNotice from "@/src/components/ConfirmationNotice";
import { ArrowRightIcon } from "@/src/components/Icons";
import {
  ABOUT_SECTIONS_PENDING,
  CHURCH_INFO,
} from "@/src/lib/church-data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About Alive Forever Worship Center in Christurajupuram, Vijayawada — church introduction, community setting, and content awaiting leadership approval.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About Us"
        title={`About ${CHURCH_INFO.name}`}
        description="A local Christian congregation in Christurajupuram, Vijayawada, Andhra Pradesh."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <SectionHeading
                eyebrow="Our Community"
                title="Rooted in Christurajupuram, Vijayawada"
                description="Alive Forever Worship Center (also listed publicly as Alive Forever Church) serves worshippers in Vijayawada from its gathering space at Yah Elegance, opposite RP Towers."
              />

              <ConfirmationNotice
                title="Official Story & Beliefs Pending Client Approval"
                description="To ensure complete accuracy, church history, mission, vision, statement of faith, and pastoral leadership profiles will be published here only after written approval from church leadership."
              />

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-logo-blue-accessible px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy"
              >
                Connect With Us
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {ABOUT_SECTIONS_PENDING.map((section) => (
                <div
                  key={section.title}
                  className="rounded-2xl border border-border-subtle bg-surface-tint p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-logo-teal">
                    Planned Section
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-bold text-navy">
                    {section.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-foreground/85">
                    {section.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
