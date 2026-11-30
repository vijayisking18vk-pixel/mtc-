'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useScrollRoute } from '@/lib/ScrollContext';
import { storyContent } from '@/content/story';
import { Bus, ChevronRight, ShieldCheck } from 'lucide-react';

export function NextStopStrip() {
  const { lang, t } = useLanguage();
  const { activeStopIndex, jumpToStop } = useScrollRoute();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Define stops mapping for next stop announcement
  const stopTitles = [
    { num: 0, ta: 'தொடக்கப் புள்ளி (முகப்பு)', en: 'Starting Point (Hero)' },
    { num: 1, ta: 'எழும்பூர் (1983)', en: 'Egmore (1983)' },
    { num: 2, ta: 'பள்ளி நாட்கள்', en: 'School Days' },
    { num: 3, ta: 'கைவினை உழைப்பு', en: 'Craftsmanship & Labour' },
    { num: 4, ta: 'ரசிகர் மன்றம் (1998)', en: 'Rasigar Mandram (1998)' },
    { num: 5, ta: 'ஓட்டுநர் இருக்கை', en: "The Driver's Seat" },
    { num: 6, ta: 'கழகப் பொறுப்புகள்', en: 'TVK Responsibilities' },
    { num: 7, ta: 'மக்கள் சேவை', en: "People's Service" },
    { num: 8, ta: 'தொண்டர்களுடன்', en: 'With Cadres' },
    { num: 9, ta: 'சிறு குறிப்பு', en: 'Personal Note' },
    { num: 10, ta: 'கள ஆவணங்கள்', en: 'Ground Archives' },
    { num: 11, ta: 'இறங்குமிடம்', en: 'Terminus' },
  ];

  const nextIndex = activeStopIndex + 1;
  const isTerminus = activeStopIndex >= 11;
  const nextStop = !isTerminus && nextIndex < stopTitles.length ? stopTitles[nextIndex] : null;

  return (
    <aside
      className={`fixed bottom-0 left-0 right-0 z-40 bg-teak-dark/95 border-t border-turmeric/50 backdrop-blur-md text-cream shadow-2xl py-2 px-3 sm:px-6 transition-all duration-500 ease-out ${
        isScrolled || activeStopIndex > 0
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-full pointer-events-none'
      }`}
      aria-label="Bus Next Stop Announcement"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 text-xs sm:text-sm">
        {/* Left: Next Stop Announcement in Amber LED matrix */}
        <div className="flex items-center gap-2 sm:gap-3 truncate">
          {/* MTC Bus Route Code Chip */}
          <span className="px-2 py-0.5 rounded bg-turmeric text-teak font-mono font-black text-[10px] sm:text-xs shrink-0 shadow-xs">
            TH-83
          </span>

          {/* Pulsing LED Dot */}
          <span className="w-2 h-2 rounded-full bg-turmeric animate-pulse shrink-0 shadow-[0_0_6px_#F0A81C]" />

          {/* Announcement Text */}
          <div className="flex items-center gap-1.5 truncate">
            <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-clay shrink-0">
              {lang === 'ta' ? (
                <>
                  <span className="sm:hidden">அடுத்து:</span>
                  <span className="hidden sm:inline">அடுத்த நிறுத்தம்:</span>
                </>
              ) : (
                'NEXT STOP:'
              )}
            </span>
            <span className="led-matrix font-mono font-bold text-xs sm:text-sm text-turmeric truncate">
              {isTerminus
                ? (lang === 'ta' ? 'இறங்குமிடம் வந்துவிட்டது' : 'Terminus Reached')
                : nextStop
                ? (lang === 'ta' ? nextStop.ta : nextStop.en)
                : (lang === 'ta' ? 'மக்கள் பாதை' : "People's Route")}
            </span>
          </div>
        </div>

        {/* Right: Safety Slogan & Jump Button */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <div className="hidden md:flex items-center gap-1.5 text-[11px] font-mono text-clay/90">
            <ShieldCheck className="w-3.5 h-3.5 text-turmeric" />
            <span>
              {lang === 'ta' ? 'பாதுகாப்பாகப் பயணிப்போம்' : 'Travel Safely'}
            </span>
          </div>

          {!isTerminus && nextStop && (
            <button
              onClick={() => jumpToStop(nextIndex)}
              className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full bg-turmeric/20 hover:bg-turmeric text-turmeric hover:text-teak border border-turmeric/50 font-mono text-[10px] sm:text-xs font-bold transition-all focus:outline-none focus:ring-1 focus:ring-turmeric active:scale-95"
              aria-label={`Jump to ${lang === 'ta' ? nextStop.ta : nextStop.en}`}
            >
              <span>{lang === 'ta' ? 'அடுத்து' : 'Next'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
