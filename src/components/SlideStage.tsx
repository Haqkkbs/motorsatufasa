import React, { useEffect, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { SlideModal } from './SlideModal';

interface SlideStageProps {
  pageKey: string;
  pageTitle: string;
  pageSubtitle?: string;
  children: React.ReactNode;
}

/**
 * Single-page presentation stage:
 * - Sits cleanly between the fixed top header and bottom Next/Prev page bar.
 * - Allows gentle smooth internal vertical scrolling (overflow-y-auto) whenever
 *   a slide is slightly taller than the user's screen (e.g. 720p laptops or A++ text),
 *   so the bottom part of any page is NEVER cut off.
 * - Automatically scrolls back to top on every page change and provides an
 *   optional full-screen Popup modal if content overflows.
 */
export const SlideStage: React.FC<SlideStageProps> = ({
  pageKey,
  pageTitle,
  pageSubtitle,
  children,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [isOverflowing, setIsOverflowing] = useState<boolean>(false);
  const [popupOpen, setPopupOpen] = useState<boolean>(false);

  // Reset scroll position and close popup automatically when changing page
  useEffect(() => {
    setPopupOpen(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [pageKey]);

  useEffect(() => {
    const checkOverflow = () => {
      const container = scrollContainerRef.current;
      if (!container) return;
      setIsOverflowing(container.scrollHeight > container.clientHeight + 24);
    };

    checkOverflow();
    const timer = window.setTimeout(checkOverflow, 140);

    const observer = new ResizeObserver(checkOverflow);
    if (scrollContainerRef.current) observer.observe(scrollContainerRef.current);
    if (contentRef.current) observer.observe(contentRef.current);
    window.addEventListener('resize', checkOverflow);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener('resize', checkOverflow);
    };
  }, [pageKey, children]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        ref={scrollContainerRef}
        className="h-full w-full overflow-y-auto overscroll-contain scroll-smooth"
      >
        <div
          ref={contentRef}
          className="w-full max-w-[1360px] mx-auto min-h-full px-4 sm:px-6 lg:px-10 py-3 sm:py-4 pb-8 flex flex-col justify-start"
        >
          {children}

          {/* Non-blocking Popup option at the bottom when page has overflow */}
          {isOverflowing && (
            <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setPopupOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/80 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs font-semibold hover:border-indigo-400 interactive-transition cursor-pointer whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Buka Paparan Penuh (Popup)</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <SlideModal
        open={popupOpen}
        onClose={() => setPopupOpen(false)}
        title={pageTitle}
        subtitle={pageSubtitle}
        maxWidthClass="max-w-6xl"
      >
        <div className="space-y-4">{children}</div>
      </SlideModal>
    </div>
  );
};
