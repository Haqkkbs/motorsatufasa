import React, { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';

interface YouTubeVideoCardProps {
  videoId: string;
  title: string;
  subtitle?: string;
  compact?: boolean;
}

export const YouTubeVideoCard: React.FC<YouTubeVideoCardProps> = ({
  videoId,
  title,
  subtitle,
  compact = false,
}) => {
  const [showPlayer, setShowPlayer] = useState<boolean>(false);
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-950/70 overflow-hidden">
      <div className="relative aspect-video w-full bg-slate-900">
        {showPlayer ? (
          <iframe
            src={embedUrl}
            title={title}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setShowPlayer(true)}
            aria-label={`Mainkan video YouTube: ${title}`}
            className="group relative w-full h-full flex items-center justify-center cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <img
              src={thumbnailUrl}
              alt={title}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.02] interactive-transition"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
            <span className="relative z-10 w-14 h-14 rounded-full bg-rose-600 group-hover:bg-rose-500 text-white flex items-center justify-center shadow-lg interactive-transition">
              <Play className="w-6 h-6 fill-current ml-0.5" />
            </span>
            <span className="absolute bottom-2.5 left-3 z-10 text-xs font-semibold text-white/95 bg-slate-950/70 px-2.5 py-1 rounded-md">
              Klik untuk mainkan video
            </span>
          </button>
        )}
      </div>

      <div
        className={`${
          compact ? 'px-3.5 py-2.5' : 'px-4 py-3'
        } flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 dark:border-slate-800`}
      >
        <div className="min-w-0 flex-1">
          <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
            {title}
          </div>
          {subtitle && (
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
              {subtitle}
            </div>
          )}
        </div>

        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-rose-700 dark:text-rose-400 hover:border-rose-400 interactive-transition whitespace-nowrap shrink-0"
        >
          Buka di YouTube
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
