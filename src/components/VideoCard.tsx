import type { VideoReference } from "@/src/lib/church-data";
import { ExternalLinkIcon, PlayIcon } from "./Icons";

interface VideoCardProps {
  video: VideoReference;
  featured?: boolean;
  tone?: "light" | "dark";
}

export default function VideoCard({
  video,
  featured = false,
  tone = "light",
}: VideoCardProps) {
  const isDark = tone === "dark";

  return (
    <article
      className={`overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
        isDark
          ? "border-white/15 bg-walnut text-stone-100 shadow-2xl"
          : "border-border-warm bg-white text-foreground shadow-sm"
      }`}
    >
      <div className="relative aspect-video w-full bg-espresso">
        <iframe
          className="h-full w-full"
          src={video.embedUrl}
          title={video.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2.5">
          {featured && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                isDark
                  ? "bg-burgundy text-white"
                  : "bg-burgundy/10 text-burgundy"
              }`}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-gold-light"
              />
              Featured Service
            </span>
          )}
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              isDark
                ? "bg-white/10 text-gold-light"
                : "bg-linen text-gold-accessible"
            }`}
          >
            <PlayIcon className="h-3 w-3" />
            {video.category}
          </span>
        </div>

        <h3
          className={`mt-4 font-serif text-xl font-bold sm:text-2xl ${
            isDark ? "text-white" : "text-espresso"
          }`}
        >
          {video.title}
        </h3>
        <p
          className={`mt-2 text-sm leading-relaxed ${
            isDark ? "text-stone-300" : "text-foreground/80"
          }`}
        >
          {video.description}
        </p>

        <div className="mt-6">
          <a
            href={video.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
              isDark
                ? "bg-gold-light text-espresso hover:bg-white"
                : "bg-burgundy text-white hover:bg-burgundy-dark"
            }`}
          >
            Watch on YouTube
            <ExternalLinkIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
