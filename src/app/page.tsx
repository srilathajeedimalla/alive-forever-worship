import Image from "next/image";
import Link from "next/link";
import Hero from "@/src/components/Hero";
import Reveal from "@/src/components/Reveal";
import SectionHeading from "@/src/components/SectionHeading";
import GatheringTabs from "@/src/components/GatheringTabs";
import VideoCard from "@/src/components/VideoCard";
import {
  ArrowRightIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/src/components/Icons";
import {
  CHURCH_INFO,
  CHURCH_PILLARS,
  FEATURED_VIDEO,
  MEDIA_CATEGORIES,
} from "@/src/lib/church-data";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Editorial Welcome & Interactive Gathering Tabs */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-border-warm bg-linen p-8 sm:p-10">
                <div className="flex items-center gap-4">
                  <div className="rounded-2xl border border-border-warm bg-white p-2.5 shadow-xs">
                    <Image
                      src="/logo/alive-forever-logo.svg"
                      alt={`${CHURCH_INFO.name} emblem`}
                      width={64}
                      height={64}
                      className="h-16 w-16"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-accessible">
                      Welcome Home
                    </p>
                    <p className="mt-1 font-serif text-xl font-bold text-espresso">
                      {CHURCH_INFO.name}
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-base leading-relaxed text-foreground/85">
                  Located in Christurajupuram, Vijayawada, our congregation
                  gathers in a quiet, welcoming sanctuary setting. Whether you
                  are visiting for the first time or looking to reconnect, there
                  is space for you here.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-burgundy"
                  >
                    Our Church Story
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-white px-5 py-2.5 text-sm font-semibold text-espresso transition-colors hover:bg-background"
                  >
                    Ask a Question
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delayMs={100} className="lg:col-span-7">
              <SectionHeading
                eyebrow="Gatherings & Visit Info"
                title="Plan Your Time With Us"
                description="Switch between our listed hours, guest guidance, and Vijayawada directions below."
              />
              <div className="mt-7">
                <GatheringTabs />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Dark Espresso Worship Media Spotlight */}
      <section className="relative overflow-hidden bg-espresso py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="animate-gentle-drift pointer-events-none absolute -left-28 top-12 h-80 w-80 rounded-full bg-burgundy/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-gold/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              tone="dark"
              eyebrow="Worship & Messages"
              title="Experience Worship Online"
              description="Watch our featured worship session directly on the page or explore the media library."
            />
            <Link
              href="/sermons"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-gold/45 bg-white/10 px-5 py-2.5 text-sm font-semibold text-gold-light transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 md:self-auto"
            >
              Browse Sermons & Media
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <Reveal direction="up" className="lg:col-span-8">
              <VideoCard video={FEATURED_VIDEO} featured tone="dark" />
            </Reveal>

            <Reveal direction="up" delayMs={120} className="lg:col-span-4">
              <div className="rounded-3xl border border-white/12 bg-walnut p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">
                  Media Library Themes
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                  Built Around Church Life
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                  As more messages and playlists are published with official
                  channel confirmation, explore recordings across:
                </p>
                <ul className="mt-5 grid grid-cols-2 gap-2.5">
                  {MEDIA_CATEGORIES.map((category) => (
                    <li key={category.slug}>
                      <Link
                        href="/sermons"
                        className="block rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-stone-100 transition-colors hover:border-gold/50 hover:text-gold-light"
                      >
                        {category.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Editorial Numbered Church Rhythm */}
      <section className="bg-linen py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Life Together"
            title="Walk With Our Church Family"
            description="Discover how worship, prayer, teaching, and community come together across Alive Forever Worship Center."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CHURCH_PILLARS.map((pillar, index) => (
              <Reveal key={pillar.step} delayMs={index * 80}>
                <Link
                  href={pillar.href}
                  className="group flex h-full flex-col justify-between rounded-3xl border border-border-warm bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-md"
                >
                  <div>
                    <span className="font-serif text-3xl font-bold text-gold/80 transition-colors group-hover:text-burgundy">
                      {pillar.step}
                    </span>
                    <h3 className="mt-4 font-serif text-xl font-bold text-espresso">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-foreground/80">
                      {pillar.summary}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy">
                    {pillar.cta}
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sacred Burgundy Closing Invitation */}
      <section className="bg-burgundy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="scale">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
                  You Are Welcome Here
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Join Us in Christurajupuram
                </h2>
                <div className="mt-4 space-y-2 text-sm text-stone-100">
                  <p className="flex items-start gap-2.5">
                    <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                    <span>{CHURCH_INFO.fullAddress}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <PhoneIcon className="h-4 w-4 shrink-0 text-gold-light" />
                    <a
                      href={CHURCH_INFO.phoneHref}
                      className="font-semibold underline decoration-gold-light/60 underline-offset-4 hover:text-gold-light"
                    >
                      {CHURCH_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-burgundy transition-all duration-200 hover:-translate-y-0.5 hover:bg-linen"
                >
                  Plan Your Visit
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <a
                  href={CHURCH_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10"
                >
                  Open Google Maps
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
