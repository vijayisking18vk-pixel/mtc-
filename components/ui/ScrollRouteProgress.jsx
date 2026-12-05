'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { useScrollRoute } from '@/lib/ScrollContext';
import { storyContent } from '@/content/story';
import { useLanguage } from '@/lib/LanguageContext';

export function ScrollRouteProgress() {
  const pathname = usePathname();
  const { progress, activeStopIndex, jumpToStop } = useScrollRoute();
  const { t } = useLanguage();

  if (pathname !== '/') {
    return null;
  }

  return (
    <>
      {/* Top progress bar removed completely per user request */}

      {/* Desktop Left Vertical Route Line with Stops */}
      <aside
        className={`hidden xl:flex fixed left-5 2xl:left-8 top-1/2 -translate-y-1/2 z-30 flex-col items-center pointer-events-auto transition-opacity duration-500 ease-out ${
          progress > 0.04 || activeStopIndex > 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        aria-label="Route Journey Stops"
      >
        <div className="relative flex flex-col items-center py-4">
          {/* Background Track Line */}
          <div className="absolute top-0 bottom-0 w-0.5 bg-clay/30 dark:bg-clay/20 rounded-full" />

          {/* Active Progress Glowing Line */}
          <div
            className="absolute top-0 w-0.5 bg-gradient-to-b from-turmeric via-terracotta to-turmeric rounded-full shadow-route-glow transition-all duration-200"
            style={{ height: `${Math.min(100, Math.max(0, progress * 100))}%` }}
          />

          {/* Stop Dots */}
          <div className="relative flex flex-col justify-between gap-3 py-1">
            {storyContent.stops.map((stop) => {
              const isActive = activeStopIndex === stop.stopNumber;
              const isPassed = activeStopIndex > stop.stopNumber;

              return (
                <div key={stop.id} className="relative group flex items-center">
                  <button
                    onClick={() => jumpToStop(stop.stopNumber)}
                    className={`relative z-10 flex items-center justify-center rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-turmeric ${
                      isActive
                        ? 'w-6 h-6 bg-turmeric text-teak font-black text-xs ring-4 ring-turmeric/30 scale-110 shadow-route-glow'
                        : isPassed
                        ? 'w-4 h-4 bg-terracotta text-white text-[9px] ring-2 ring-terracotta/40'
                        : 'w-3.5 h-3.5 bg-cream-dark dark:bg-teak border border-clay/60 hover:scale-125'
                    }`}
                    aria-label={`Jump to Stop ${stop.stopNumber}: ${t(stop.destinationTitle)}`}
                  >
                    {isActive ? (
                      <span className="font-mono text-[10px] leading-none">{stop.stopNumber}</span>
                    ) : isPassed ? (
                      <span className="font-mono text-[8px] leading-none">✓</span>
                    ) : null}
                  </button>

                  {/* Tooltip on Hover */}
                  <div className="absolute left-8 px-2.5 py-1 rounded bg-teak-dark/95 border border-turmeric/50 text-white text-xs font-medium whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity shadow-lg">
                    <span className="text-turmeric font-mono font-bold mr-1">
                      {stop.yearOrStop ? stop.yearOrStop : `STOP ${stop.stopNumber}`}
                    </span>
                    <span>{t(stop.destinationTitle)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}
