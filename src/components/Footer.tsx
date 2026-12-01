import Image from "next/image";
import Link from "next/link";
import { CHURCH_INFO, FEATURED_VIDEO, NAV_ITEMS } from "@/src/lib/church-data";
import { ClockIcon, MapPinIcon, PhoneIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-navy bg-navy text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white p-1.5 shadow-xs">
                <Image
                  src="/logo/alive-forever-logo.svg"
                  alt={`${CHURCH_INFO.name} logo`}
                  width={40}
                  height={40}
                  className="h-10 w-10"
                />
              </div>
              <div>
                <p className="text-base font-bold text-white">
                  {CHURCH_INFO.name}
                </p>
                <p className="text-xs text-teal-300">
                  {CHURCH_INFO.city}, {CHURCH_INFO.state}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              A local Christian congregation in Christurajupuram, Vijayawada.
              Welcoming visitors for worship, fellowship, and prayer.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-teal-300">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-200 transition-colors hover:text-sky-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-teal-300">
              Location & Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                <span>{CHURCH_INFO.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="h-4 w-4 shrink-0 text-sky-300" />
                <a
                  href={CHURCH_INFO.phoneHref}
                  className="transition-colors hover:text-sky-300"
                >
                  {CHURCH_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
            <a
              href={CHURCH_INFO.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center text-sm font-medium text-sky-300 underline decoration-teal-400/60 underline-offset-4 transition-colors hover:text-white"
            >
              Search location on Google Maps
            </a>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-teal-300">
              Listed Hours & Media
            </h2>
            <div className="mt-4 space-y-2.5 text-sm text-slate-200">
              <div className="flex items-start gap-2.5">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                <div className="space-y-1">
                  {CHURCH_INFO.publicListingHours.map((entry) => (
                    <p key={entry.days}>
                      <span className="font-medium text-white">{entry.days}:</span>{" "}
                      {entry.hours}
                    </p>
                  ))}
                  <p className="text-xs text-slate-300">
                    Public listing hours; please confirm worship timings directly.
                  </p>
                </div>
              </div>
              <p className="pt-2">
                <a
                  href={FEATURED_VIDEO.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-sky-300 underline decoration-teal-400/60 underline-offset-4 transition-colors hover:text-white"
                >
                  Watch Worship Service Video on YouTube
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>© 2026 {CHURCH_INFO.name}. All rights reserved.</p>
          <p>
            Christurajupuram, Vijayawada · Andhra Pradesh 520008, India
          </p>
        </div>
      </div>
    </footer>
  );
}
