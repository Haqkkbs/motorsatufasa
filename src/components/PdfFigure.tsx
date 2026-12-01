import React, { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';

interface PdfFigureProps {
  src: string;
  alt: string;
  caption: string;
  pageRef?: string;
  aspectClass?: string;
  compact?: boolean;
}

export const PdfFigure: React.FC<PdfFigureProps> = ({
  src,
  alt,
  caption,
  pageRef,
  aspectClass = 'max-h-64',
  compact = false,
}) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      <figure className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 overflow-hidden flex flex-col">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group relative w-full bg-white p-2.5 flex items-center justify-center cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          aria-label={`Besarkan rajah: ${caption}`}
        >
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            className={`w-full ${aspectClass} object-contain rounded-lg`}
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900/80 text-white text-xs font-semibold opacity-90 group-hover:opacity-100 interactive-transition">
            <Maximize2 className="w-3.5 h-3.5" />
            Besarkan
          </span>
        </button>

        <figcaption
          className={`${
            compact ? 'px-3.5 py-2.5' : 'px-4 py-3'
          } border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 flex items-start justify-between gap-3`}
        >
          <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 leading-snug">
            {caption}
          </span>
          {pageRef && (
            <span className="font-mono text-xs text-indigo-700 dark:text-indigo-400 shrink-0 pt-0.5">
              {pageRef}
            </span>
          )}
        </figcaption>
      </figure>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-xs"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={caption}
        >
          <div
            className="relative max-w-5xl w-full max-h-[92vh] rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 truncate">
                  {caption}
                </div>
                {pageRef && (
                  <div className="text-xs font-mono text-indigo-700 dark:text-indigo-400">
                    Sumber Asal Nota PDF SEE20132 · {pageRef}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup paparan besar"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-4 sm:p-6 bg-white flex items-center justify-center">
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[75vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
