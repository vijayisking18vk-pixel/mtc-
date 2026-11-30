'use client';

import React, { useState, useRef, useCallback } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { storyContent } from '@/content/story';
import { ChevronsLeftRight, CheckCircle, AlertTriangle } from 'lucide-react';

export function BeforeAfterSlider() {
  const { lang, t } = useLanguage();
  const [sliderPos, setSliderPos] = useState(50);
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const item = storyContent.civicBeforeAfter.items[activeItemIndex];

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percent);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches && e.touches[0]) {
      updatePosition(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) {
      updatePosition(e.clientX);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-8 sm:my-12 p-3.5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl bg-white/95 dark:bg-teak-dark/95 border-2 border-clay/50 shadow-bus-card">
      <div className="mb-4 sm:mb-6 text-center">
        <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-turmeric/15 text-terracotta dark:text-turmeric text-[10px] sm:text-xs font-bold font-mono">
          CIVIC TRANSFORMATION
        </span>
        <h3 className="font-displayTa text-xl sm:text-2xl md:text-3xl font-bold text-teak dark:text-cream mt-1.5 sm:mt-2">
          {t(storyContent.civicBeforeAfter.title)}
        </h3>
        <p className="text-xs sm:text-sm text-teak/70 dark:text-clay/80 mt-1 max-w-xl mx-auto px-1">
          {t(storyContent.civicBeforeAfter.subtitle)}
        </p>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-3 sm:mt-4">
          {storyContent.civicBeforeAfter.items.map((it, idx) => (
            <button
              key={it.id}
              onClick={() => {
                setActiveItemIndex(idx);
                setSliderPos(50);
              }}
              className={`px-3 sm:px-4 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all focus:outline-none focus:ring-2 focus:ring-turmeric active:scale-95 ${
                activeItemIndex === idx
                  ? 'bg-terracotta text-white shadow-md'
                  : 'bg-cream dark:bg-teak text-teak dark:text-cream hover:bg-clay/30 border border-clay/30'
              }`}
            >
              {t(it.title)}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Slider Box */}
      <div
        ref={containerRef}
        onMouseDown={() => (isDragging.current = true)}
        onMouseUp={() => (isDragging.current = false)}
        onMouseLeave={() => (isDragging.current = false)}
        onMouseMove={handleMouseMove}
        onTouchStart={() => (isDragging.current = true)}
        onTouchEnd={() => (isDragging.current = false)}
        onTouchMove={handleTouchMove}
        className="relative h-64 sm:h-80 md:h-96 w-full rounded-xl overflow-hidden select-none cursor-ew-resize border border-clay/40 bg-stone-900 touch-pan-y"
      >
        {/* AFTER (Restored) */}
        <div className="absolute inset-0 flex flex-col justify-end p-3.5 sm:p-6 bg-gradient-to-t from-emerald-950 via-teal-900 to-emerald-900">
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 flex items-center gap-1 px-2 sm:px-3 py-1 rounded-md bg-emerald-600/90 text-white font-mono text-[10px] sm:text-xs font-bold shadow">
            <CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>{t(item.afterLabel)}</span>
          </div>

          <div className="relative z-10 text-white max-w-sm">
            <div className="text-[10px] sm:text-xs text-emerald-300 font-mono">LOCATION: {t(item.location)}</div>
            <div className="text-xs sm:text-sm font-medium mt-0.5 sm:mt-1 text-emerald-50 drop-shadow line-clamp-3">
              {t(item.desc)}
            </div>
          </div>
        </div>

        {/* BEFORE (Problem) */}
        <div
          className="absolute inset-0 overflow-hidden flex flex-col justify-end p-3.5 sm:p-6 bg-gradient-to-t from-stone-950 via-amber-950 to-stone-900"
          style={{ width: `${sliderPos}%` }}
        >
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 flex items-center gap-1 px-2 sm:px-3 py-1 rounded-md bg-red-700/90 text-white font-mono text-[10px] sm:text-xs font-bold shadow whitespace-nowrap">
            <AlertTriangle className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>{t(item.beforeLabel)}</span>
          </div>

          <div className="relative z-10 text-white w-60 sm:w-80">
            <div className="text-[10px] sm:text-xs text-amber-300 font-mono">LOCATION: {t(item.location)}</div>
            <div className="text-xs sm:text-sm font-medium mt-0.5 sm:mt-1 text-stone-200 drop-shadow line-clamp-3">
              {lang === 'ta'
                ? 'பொதுமக்கள் சிரமப்பட்ட தொடர் கழிவுநீர் / குடிநீர் சிக்கல்'
                : 'Persistent overflow disrupting movement'}
            </div>
          </div>
        </div>

        {/* Divider Line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-turmeric shadow-route-glow pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          {/* Centered Drag Handle Knob */}
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-turmeric border-2 border-teak-dark flex items-center justify-center text-teak shadow-lg">
            <ChevronsLeftRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teak font-bold" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-clay mt-2.5 sm:mt-3 px-1">
        <span>◂ தொட்டு இழுக்கவும் (DRAG) ▸</span>
        <span>KOLATHUR ACTION</span>
      </div>
    </div>
  );
}
