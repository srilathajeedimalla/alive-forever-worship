import type { Metadata } from "next";
import PageBanner from "@/src/components/PageBanner";
import Reveal from "@/src/components/Reveal";
import MediaBrowser from "@/src/components/MediaBrowser";
import { CHURCH_INFO } from "@/src/lib/church-data";

export const metadata: Metadata = {
  title: "Sermons & Media",
  description:
    "Watch our featured worship service video and explore sermon, prayer, event, and testimony categories from Alive Forever Worship Center.",
};

export default function SermonsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Sermons & Media"
        title="Worship Sessions & Messages"
        description={CHURCH_INFO.listingNotes.channelNote}
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <MediaBrowser />
          </Reveal>
        </div>
      </section>
    </>
  );
}
