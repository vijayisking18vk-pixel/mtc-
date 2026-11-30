'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';

interface BusStopSignProps {
  stopNumber: number;
  yearOrStop: string;
  destinationTitle: {
    ta: string;
    en: string;
  };
}

export function BusStopSign({ stopNumber, yearOrStop, destinationTitle }: BusStopSignProps) {
  const { lang, t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 select-none"
      aria-hidden="true"
    >
      {/* Flat SVG Bus Stop Sign (Pole + Flag Plate) */}
      <div className="flex items-center">
        {/* Pole Base & Vertical Post */}
        <div className="relative flex flex-col items-center">
          {/* Top Finial Sphere */}
          <div className="w-3.5 h-3.5 rounded-full bg-turmeric border-2 border-teak-dark shadow-sm" />
          
          {/* Main Pole */}
          <div className="w-1.5 h-16 sm:h-20 bg-gradient-to-r from-clay via-teak to-teak-dark rounded-full shadow-inner" />
          
          {/* Base Mount Ring */}
          <div className="w-4 h-1.5 rounded-full bg-teak-dark border border-clay/60" />
        </div>

        {/* Flag Plate mounted horizontally on the pole */}
        <div className="-ml-1 relative flex items-center">
          {/* Bracket connector */}
          <div className="w-3 h-2 bg-teak-dark border-y border-clay/50 rounded-l" />

          {/* Bus Stop Flag Badge */}
          <div className="relative flex items-center rounded-xl bg-teak-dark border-2 border-turmeric px-3 sm:px-4 py-1.5 sm:py-2 shadow-md">
            {/* Flashing Amber Indicator */}
            <span className="w-2 h-2 rounded-full bg-turmeric animate-pulse mr-2 sm:mr-2.5 shrink-0 shadow-[0_0_8px_#F0A81C]" />

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-clay uppercase">
                  {lang === 'ta' ? `நிறுத்தம் 0${stopNumber}` : `STOP 0${stopNumber}`}
                </span>
                <span className="text-turmeric/60 text-[10px]">•</span>
                <span className="led-matrix font-mono font-bold text-xs sm:text-sm text-turmeric tracking-wider">
                  {yearOrStop}
                </span>
              </div>
              <span className="text-xs sm:text-sm font-bold text-cream font-displayTa leading-tight">
                {t(destinationTitle)}
              </span>
            </div>

            {/* Subtle rivet screws on plate corners */}
            <div className="absolute top-1 right-1 w-1 h-1 rounded-full bg-clay/50" />
            <div className="absolute bottom-1 right-1 w-1 h-1 rounded-full bg-clay/50" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
