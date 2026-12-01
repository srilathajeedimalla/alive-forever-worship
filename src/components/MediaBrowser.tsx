"use client";

import { useState } from "react";
import { FEATURED_VIDEO, MEDIA_CATEGORIES } from "@/src/lib/church-data";
import VideoCard from "./VideoCard";

export default function MediaBrowser() {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");

  const activeCategory = MEDIA_CATEGORIES.find(
    (item) => item.slug === selectedSlug
  );

  const showFeaturedVideo =
    selectedSlug === "all" || selectedSlug === "worship-sessions";

  return (
    <div className="space-y-8">
      <div
        role="group"
        aria-label="Filter media categories"
        className="flex flex-wrap gap-2.5"
      >
        <button
          type="button"
          onClick={() => setSelectedSlug("all")}
          aria-pressed={selectedSlug === "all"}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
            selectedSlug === "all"
              ? "bg-burgundy text-white shadow-xs"
              : "border border-border-warm bg-white text-espresso hover:bg-linen"
          }`}
        >
          All Media
        </button>

        {MEDIA_CATEGORIES.map((category) => {
          const isSelected = selectedSlug === category.slug;
          return (
            <button
              key={category.slug}
              type="button"
              onClick={() => setSelectedSlug(category.slug)}
              aria-pressed={isSelected}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                isSelected
                  ? "bg-burgundy text-white shadow-xs"
                  : "border border-border-warm bg-white text-espresso hover:bg-linen"
              }`}
            >
              {category.title}
            </button>
          );
        })}
      </div>

      {showFeaturedVideo ? (
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <VideoCard video={FEATURED_VIDEO} featured />
          </div>
          <div className="rounded-3xl border border-border-warm bg-linen p-6 sm:p-8 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-accessible">
              Featured Category
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-espresso">
              {activeCategory ? activeCategory.title : "Worship Sessions & Sermons"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">
              {activeCategory
                ? activeCategory.description
                : "Watch our client-supplied worship recording and browse categories ready for upcoming sermons, prayer sessions, and testimonies."}
            </p>
          </div>
        </div>
      ) : (
        <div
          role="status"
          className="rounded-3xl border border-border-warm bg-linen p-8 sm:p-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-accessible">
            {activeCategory?.title}
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-espresso">
            {activeCategory?.title} Collection
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground/85">
            {activeCategory?.description} New recordings and playlists for this
            category will be added once the official church YouTube channel is
            confirmed.
          </p>
          <button
            type="button"
            onClick={() => setSelectedSlug("worship-sessions")}
            className="mt-5 rounded-full bg-burgundy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-burgundy-dark"
          >
            Watch Featured Worship Session
          </button>
        </div>
      )}
    </div>
  );
}
