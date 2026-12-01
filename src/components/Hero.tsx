import Image from "next/image";
import Link from "next/link";
import { CHURCH_INFO } from "@/src/lib/church-data";
import { ArrowRightIcon, ClockIcon, MapPinIcon, PlayIcon } from "./Icons";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <Image
        src="/images/hero-sanctuary.svg"
        alt=""
        fill
        priority
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy/80 to-navy/65"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-teal-200 backdrop-blur-xs">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-flame-coral"
            />
            Christurajupuram · Vijayawada, Andhra Pradesh
          </div>

          <h1 className="mt-5 font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
            Welcome to {CHURCH_INFO.name}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            A peaceful, welcoming Christian congregation in the heart of
            Christurajupuram, Vijayawada. Join us in worship, explore our
            worship media, or plan your first visit with us.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-logo-blue-accessible px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-logo-blue"
            >
              Plan Your Visit
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/sermons"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
            >
              <PlayIcon className="h-4 w-4 text-teal-300" />
              Watch Worship Video
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/15 bg-white/95 p-6 text-foreground shadow-xl sm:p-7">
            <div className="flex items-center gap-4 border-b border-border-subtle pb-5">
              <Image
                src="/logo/alive-forever-logo.svg"
                alt={`${CHURCH_INFO.name} emblem`}
                width={68}
                height={68}
                className="h-16 w-16 shrink-0"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-logo-blue-accessible">
                  Visitor Snapshot
                </p>
                <p className="mt-0.5 font-serif text-lg font-bold text-navy">
                  {CHURCH_INFO.name}
                </p>
              </div>
            </div>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-logo-blue-accessible" />
                <div>
                  <dt className="font-semibold text-navy">Location</dt>
                  <dd className="mt-0.5 text-foreground/85">
                    First Floor, Yah Elegance, Door No. 53-4-46/1, opposite RP
                    Towers, Christurajupuram, Vijayawada 520008
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-logo-teal" />
                <div>
                  <dt className="font-semibold text-navy">
                    Public Listing Hours
                  </dt>
                  <dd className="mt-0.5 text-foreground/85">
                    Mon, Tue, Thu–Sun: 08:00–20:00 · Wed: 08:00–22:00
                  </dd>
                  <dd className="mt-1 text-xs text-foreground/70">
                    Please call {CHURCH_INFO.phoneDisplay} to confirm exact
                    service timings.
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
