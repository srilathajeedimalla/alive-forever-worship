import type { VideoReference } from "@/src/lib/church-data";
import { ExternalLinkIcon, PlayIcon } from "./Icons";

interface VideoCardProps {
  video: VideoReference;
  featured?: boolean;
}

export default function VideoCard({ video, featured = false }: VideoCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-xs">
      <div className="relative aspect-video w-full bg-navy">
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

      <div className="p-6">
        <div className="flex flex-wrap items-center gap-2.5">
          {featured && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-900">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-flame-coral"
              />
              Featured
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-tint px-2.5 py-1 text-xs font-semibold text-navy">
            <PlayIcon className="h-3 w-3 text-logo-blue-accessible" />
            {video.category}
          </span>
        </div>

        <h3 className="mt-3 font-serif text-xl font-bold text-navy">
          {video.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/85">
          {video.description}
        </p>
        <p className="mt-3 text-xs text-foreground/70">
          {video.verificationNote}
        </p>

        <div className="mt-5">
          <a
            href={video.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-logo-blue-accessible px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy"
          >
            Watch on YouTube
            <ExternalLinkIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
