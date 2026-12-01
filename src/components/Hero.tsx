import Image from "next/image";
import Link from "next/link";
import { CHURCH_INFO } from "@/src/lib/church-data";
import { ArrowRightIcon, ClockIcon, MapPinIcon, PhoneIcon, PlayIcon } from "./Icons";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-espresso text-white">
      <div className="animate-gentle-drift absolute inset-0">
        <Image
          src="/images/hero-sanctuary.svg"
          alt=""
          fill
          priority
          className="object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-espresso/70 via-espresso/60 to-espresso/95"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 sm:pb-16 sm:pt-24 lg:px-8 lg:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="animate-hero-enter inline-flex items-center gap-2.5 rounded-full border border-gold/35 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-light backdrop-blur-xs">
            <span>Christurajupuram · Vijayawada</span>
          </div>

          <h1 className="animate-hero-enter-delay-1 mt-6 font-serif text-4xl font-bold tracking-tight text-white sm:text-6xl lg:leading-[1.1]">
            A Sanctuary of Worship, Prayer & Living Hope
          </h1>

          <p className="animate-hero-enter-delay-2 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-stone-200 sm:text-lg">
            Welcome to {CHURCH_INFO.name}. Gather with a peaceful local
            congregation in Vijayawada, experience worship together, and plan
            your first visit.
          </p>

          <div className="animate-hero-enter-delay-2 mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-burgundy px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-burgundy-dark sm:w-auto"
            >
              Plan Your Visit
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/sermons"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/50 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 sm:w-auto"
            >
              <PlayIcon className="h-4 w-4 text-gold-light" />
              Watch Worship Video
            </Link>
          </div>
        </div>

        {/* Floating Visitor Bar */}
        <div className="animate-hero-enter-delay-2 mt-14 grid grid-cols-1 gap-4 rounded-3xl border border-white/15 bg-walnut/85 p-5 backdrop-blur-md sm:p-6 md:grid-cols-3">
          <div className="flex items-start gap-3">
            <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" />
            <div className="text-sm">
              <p className="font-semibold text-white">Location</p>
              <p className="mt-0.5 text-stone-300">
                First Floor, Yah Elegance, opposite RP Towers, Christurajupuram
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-white/10 pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
            <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" />
            <div className="text-sm">
              <p className="font-semibold text-white">Listed Hours</p>
              <p className="mt-0.5 text-stone-300">
                Mon–Sun: 08:00–20:00 · Wed until 22:00
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-white/10 pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
            <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" />
            <div className="text-sm">
              <p className="font-semibold text-white">Confirm Service Times</p>
              <a
                href={CHURCH_INFO.phoneHref}
                className="mt-0.5 inline-block font-semibold text-gold-light hover:text-white"
              >
                {CHURCH_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
