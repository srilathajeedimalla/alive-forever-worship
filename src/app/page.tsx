import Link from "next/link";
import Hero from "@/src/components/Hero";
import SectionHeading from "@/src/components/SectionHeading";
import VideoCard from "@/src/components/VideoCard";
import ConfirmationNotice from "@/src/components/ConfirmationNotice";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/src/components/Icons";
import {
  CHURCH_INFO,
  FEATURED_VIDEO,
  MEDIA_CATEGORIES,
} from "@/src/lib/church-data";

const EXPLORE_CARDS = [
  {
    title: "About Us",
    description:
      "Learn about our congregation in Vijayawada and view the sections awaiting church-approved story and leadership details.",
    href: "/about",
    cta: "Read About Us",
  },
  {
    title: "Ministries",
    description:
      "See how worship, prayer, youth, and community ministries will be presented once confirmed by the church.",
    href: "/ministries",
    cta: "View Ministries",
  },
  {
    title: "Events & Announcements",
    description:
      "Stay informed about upcoming programmes, special gatherings, and church notices as dates are published.",
    href: "/events",
    cta: "See Events",
  },
  {
    title: "Gallery",
    description:
      "A dedicated space for approved congregation photography and worship highlights shared with permission.",
    href: "/gallery",
    cta: "Open Gallery",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Welcome & Service Hours Highlight */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Welcome"
                title="A Peaceful Place to Gather and Worship in Vijayawada"
                description="Alive Forever Worship Center serves local families and visitors in Christurajupuram. Whether you are new to Vijayawada or looking for a church home, we welcome you to connect with us."
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/worship-services"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-logo-blue-accessible"
                >
                  Worship Services & Directions
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-lg border border-navy/25 px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint"
                >
                  About the Church
                </Link>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="rounded-2xl border border-border-subtle bg-surface-tint p-6 sm:p-7">
                <div className="flex items-center gap-2.5 text-navy">
                  <ClockIcon className="h-5 w-5 text-logo-teal" />
                  <h3 className="font-serif text-xl font-bold">
                    Listed Hours & Service Schedule
                  </h3>
                </div>
                <dl className="mt-4 divide-y divide-border-subtle text-sm">
                  {CHURCH_INFO.publicListingHours.map((item) => (
                    <div
                      key={item.days}
                      className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                    >
                      <dt className="font-medium text-navy">{item.days}</dt>
                      <dd className="font-semibold text-logo-blue-accessible">
                        {item.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <ConfirmationNotice
                title="Service Timing Confirmation"
                description={CHURCH_INFO.listingNotes.hoursNote}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Sermon / Worship Video */}
      <section className="border-y border-border-subtle bg-surface-tint py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Sermons & Media"
              title="Featured Worship Session"
              description="Experience worship from Alive Forever Worship Center. Watch the featured video directly or explore our planned media categories."
            />
            <Link
              href="/sermons"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-navy/25 bg-white px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white md:self-auto"
            >
              All Media Categories
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <VideoCard video={FEATURED_VIDEO} featured />
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="rounded-2xl border border-border-subtle bg-white p-6">
                <h3 className="font-serif text-lg font-bold text-navy">
                  Upcoming Media Library Categories
                </h3>
                <p className="mt-1.5 text-sm text-foreground/80">
                  Once the official YouTube channel URL is confirmed, videos
                  and playlists will be organized across these categories:
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {MEDIA_CATEGORIES.map((cat) => (
                    <li
                      key={cat.slug}
                      className="rounded-lg border border-border-subtle bg-surface-tint/60 px-3.5 py-2.5"
                    >
                      <p className="text-sm font-semibold text-navy">
                        {cat.title}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border-subtle bg-white p-6">
                <div className="flex items-center gap-2 text-navy">
                  <CalendarIcon className="h-5 w-5 text-flame-coral" />
                  <h3 className="font-serif text-lg font-bold">
                    Next Events & Notices
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                  Special programmes and weekly notices will be posted once
                  dates are confirmed by church leadership.
                </p>
                <Link
                  href="/events"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-logo-blue-accessible hover:text-navy"
                >
                  View Events & Announcements
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Sitemap Pages */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Church Life"
            title="Explore Alive Forever Worship Center"
            description="Browse key sections of our church website as confirmed ministries, events, and approved stories are added."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORE_CARDS.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-6 transition-colors hover:border-logo-blue hover:bg-surface-tint/50"
              >
                <div>
                  <h3 className="font-serif text-lg font-bold text-navy group-hover:text-logo-blue-accessible">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                    {card.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-logo-blue-accessible">
                  {card.cta}
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Visit & Contact CTA */}
      <section className="border-t border-border-subtle bg-surface-tint py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-border-subtle bg-white p-8 shadow-xs lg:flex-row lg:items-center lg:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-logo-teal">
                Visit Us in Christurajupuram
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-navy sm:text-3xl">
                Plan Your Visit or Reach Out
              </h2>
              <div className="mt-4 space-y-2 text-sm text-foreground/85">
                <p className="flex items-start gap-2.5">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-logo-blue-accessible" />
                  <span>{CHURCH_INFO.fullAddress}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <PhoneIcon className="h-4 w-4 shrink-0 text-logo-blue-accessible" />
                  <a
                    href={CHURCH_INFO.phoneHref}
                    className="font-medium text-navy hover:text-logo-blue-accessible"
                  >
                    {CHURCH_INFO.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-logo-blue-accessible px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy"
              >
                Contact & Visit Form
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={CHURCH_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-navy/25 px-5 py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-surface-tint"
              >
                Open Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
