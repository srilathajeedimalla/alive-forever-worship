import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/src/components/PageBanner";
import SectionHeading from "@/src/components/SectionHeading";
import ConfirmationNotice from "@/src/components/ConfirmationNotice";
import { ArrowRightIcon, PlayIcon } from "@/src/components/Icons";
import { FEATURED_VIDEO } from "@/src/lib/church-data";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Approved photography and worship video highlights from Alive Forever Worship Center in Vijayawada.",
};

const GALLERY_SLOTS = [
  {
    label: "Sanctuary & Worship Gathering",
    note: "Reserved for church-approved photography",
  },
  {
    label: "Fellowship & Community",
    note: "Reserved for church-approved photography",
  },
  {
    label: "Special Services & Prayer",
    note: "Reserved for church-approved photography",
  },
] as const;

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Gallery"
        title="Church Photography & Video Highlights"
        description="A calm, dedicated space for approved congregation photography and worship highlights shared with church permission."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Visual Highlights"
              title="Approved Gallery Collection"
              description="High-resolution photos from church gatherings will be added here once supplied and cleared for publication."
            />
            <Link
              href="/sermons"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-logo-blue-accessible px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy md:self-auto"
            >
              <PlayIcon className="h-4 w-4" />
              Watch Featured Video
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {GALLERY_SLOTS.map((slot) => (
              <div
                key={slot.label}
                className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-dashed border-border-subtle bg-surface-tint p-6 text-center"
              >
                <p className="font-serif text-lg font-bold text-navy">
                  {slot.label}
                </p>
                <p className="mt-2 text-xs font-medium text-foreground/75">
                  {slot.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ConfirmationNotice
              title="Image Permissions & Licensing"
              description="In accordance with church media guidelines, only church-owned or properly licensed photographs with permission are displayed in the gallery."
            />

            <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-white p-5">
              <div>
                <p className="text-sm font-semibold text-navy">
                  Video Highlight Available Now
                </p>
                <p className="mt-1 text-sm text-foreground/85">
                  Watch the client-supplied worship service recording on our{" "}
                  <Link
                    href="/sermons"
                    className="font-semibold text-logo-blue-accessible underline underline-offset-4 hover:text-navy"
                  >
                    Sermons & Media
                  </Link>{" "}
                  page or open it directly on YouTube.
                </p>
              </div>
              <a
                href={FEATURED_VIDEO.watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-logo-blue-accessible hover:text-navy"
              >
                Open Worship Video on YouTube
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
