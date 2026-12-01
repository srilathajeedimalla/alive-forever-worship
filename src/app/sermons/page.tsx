import type { Metadata } from "next";
import PageBanner from "@/src/components/PageBanner";
import SectionHeading from "@/src/components/SectionHeading";
import VideoCard from "@/src/components/VideoCard";
import ConfirmationNotice from "@/src/components/ConfirmationNotice";
import {
  CHURCH_INFO,
  FEATURED_VIDEO,
  MEDIA_CATEGORIES,
} from "@/src/lib/church-data";

export const metadata: Metadata = {
  title: "Sermons & Media",
  description:
    "Watch the featured worship service video for Alive Forever Worship Center and browse planned sermon and media categories.",
};

export default function SermonsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Sermons & Media"
        title="Worship Sessions & Messages"
        description="Watch the client-supplied worship service video and explore the media categories prepared for the church library."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <VideoCard video={FEATURED_VIDEO} featured />
            </div>

            <div className="space-y-6 lg:col-span-4">
              <ConfirmationNotice
                title="Official YouTube Channel Pending"
                description={CHURCH_INFO.listingNotes.channelNote}
              />

              <div className="rounded-2xl border border-border-subtle bg-white p-6">
                <h2 className="font-serif text-lg font-bold text-navy">
                  Media Guidelines
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                  Videos on this page link directly to YouTube without
                  unauthorized re-uploads or unverified third-party channel
                  feeds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border-subtle bg-surface-tint py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Content Structure"
            title="Planned Media Categories"
            description="As the church supplies approved titles, dates, descriptions, and playlists, media will be organized across these six areas."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MEDIA_CATEGORIES.map((category) => (
              <div
                key={category.slug}
                className="rounded-2xl border border-border-subtle bg-white p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-logo-teal">
                  Category
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-bold text-navy">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                  {category.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
