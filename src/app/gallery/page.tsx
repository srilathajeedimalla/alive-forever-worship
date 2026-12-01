import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/src/components/PageBanner";
import Reveal from "@/src/components/Reveal";
import SectionHeading from "@/src/components/SectionHeading";
import VideoCard from "@/src/components/VideoCard";
import { ArrowRightIcon } from "@/src/components/Icons";
import { FEATURED_VIDEO } from "@/src/lib/church-data";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Worship video highlights and upcoming approved congregation photography from Alive Forever Worship Center in Vijayawada.",
};

const GALLERY_THEMES = [
  {
    title: "Sunday Worship",
    subtitle: "Congregational praise & sanctuary moments",
  },
  {
    title: "Prayer & Fellowship",
    subtitle: "Church family gathering in Christurajupuram",
  },
  {
    title: "Special Services",
    subtitle: "Seasonal celebrations & community outreach",
  },
] as const;

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Gallery"
        title="Moments From Church Life"
        description="Watch our worship highlight video and explore spaces prepared for church-approved photography."
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-7">
              <VideoCard video={FEATURED_VIDEO} featured />
            </Reveal>

            <Reveal direction="right" delayMs={100} className="space-y-5 lg:col-span-5">
              <SectionHeading
                eyebrow="Photo Albums"
                title="Approved Church Photography"
                description="Photography from church services and community events will be published here once approved and shared by Alive Forever Worship Center."
              />

              <div className="space-y-3">
                {GALLERY_THEMES.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-border-warm bg-linen px-5 py-4 transition-colors hover:border-gold"
                  >
                    <p className="font-serif text-lg font-bold text-espresso">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-foreground/75">
                      {item.subtitle}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/sermons"
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-burgundy"
              >
                Explore All Media
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
