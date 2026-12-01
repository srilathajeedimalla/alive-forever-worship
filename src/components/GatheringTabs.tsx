"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { CHURCH_INFO } from "@/src/lib/church-data";
import { ArrowRightIcon, ClockIcon, ExternalLinkIcon, MapPinIcon, PhoneIcon } from "./Icons";

const TABS = [
  { id: "hours", label: "Listed Hours" },
  { id: "expect", label: "First-Time Guests" },
  { id: "directions", label: "Location & Maps" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function GatheringTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("hours");

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveTab(TABS[(idx + 1) % TABS.length].id);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveTab(TABS[(idx - 1 + TABS.length) % TABS.length].id);
    }
  }

  return (
    <div className="rounded-3xl border border-border-warm bg-white p-6 shadow-sm sm:p-8">
      <div
        role="tablist"
        aria-label="Gathering and visitor details"
        className="flex flex-wrap gap-2 border-b border-border-warm pb-4"
      >
        {TABS.map((tab, idx) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                selected
                  ? "bg-burgundy text-white shadow-xs"
                  : "bg-linen text-espresso/80 hover:bg-border-warm/60 hover:text-espresso"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="pt-6">
        {activeTab === "hours" && (
          <div
            id="panel-hours"
            role="tabpanel"
            aria-labelledby="tab-hours"
            className="animate-hero-enter space-y-5"
          >
            <div className="flex items-center gap-2.5 text-espresso">
              <ClockIcon className="h-5 w-5 text-gold-accessible" />
              <h3 className="font-serif text-xl font-bold">
                Weekly Gathering & Opening Hours
              </h3>
            </div>
            <dl className="divide-y divide-border-warm text-sm">
              {CHURCH_INFO.publicListingHours.map((entry) => (
                <div
                  key={entry.days}
                  className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                >
                  <dt className="font-medium text-espresso">{entry.days}</dt>
                  <dd className="font-semibold text-burgundy">{entry.hours}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs leading-relaxed text-foreground/75">
              {CHURCH_INFO.listingNotes.hoursNote}
            </p>
          </div>
        )}

        {activeTab === "expect" && (
          <div
            id="panel-expect"
            role="tabpanel"
            aria-labelledby="tab-expect"
            className="animate-hero-enter space-y-4"
          >
            <h3 className="font-serif text-xl font-bold text-espresso">
              Preparing for Your Visit
            </h3>
            <p className="text-sm leading-relaxed text-foreground/85">
              Visitors describe Alive Forever Worship Center as a peaceful,
              welcoming congregation. Whether you are visiting Vijayawada or
              looking for a church community nearby, we would be glad to greet
              you.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/worship-services"
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-burgundy"
              >
                Full Visitor Guide
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={CHURCH_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-linen px-5 py-2.5 text-sm font-semibold text-espresso transition-colors hover:bg-border-warm/50"
              >
                <PhoneIcon className="h-4 w-4 text-burgundy" />
                {CHURCH_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        )}

        {activeTab === "directions" && (
          <div
            id="panel-directions"
            role="tabpanel"
            aria-labelledby="tab-directions"
            className="animate-hero-enter space-y-4"
          >
            <div className="flex items-start gap-3">
              <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
              <div>
                <h3 className="font-serif text-xl font-bold text-espresso">
                  Yah Elegance, Christurajupuram
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-foreground/85">
                  {CHURCH_INFO.fullAddress}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={CHURCH_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-burgundy-dark"
              >
                Open in Google Maps
                <ExternalLinkIcon className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-linen px-5 py-2.5 text-sm font-semibold text-espresso transition-colors hover:bg-border-warm/50"
              >
                Send a Visit Note
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
