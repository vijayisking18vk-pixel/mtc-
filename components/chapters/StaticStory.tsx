'use client';

import React from 'react';
import { storyContent } from '@/content/story';
import { ChapterStopCard } from './ChapterStopCard';
import { HeroStop } from './HeroStop';
import { GallerySection } from '@/components/gallery/GallerySection';
import { ContactSection } from '@/components/form/ContactSection';
import { VictoryPathSection } from './VictoryPathSection';
import { NextStopStrip } from '@/components/ui/NextStopStrip';

export function StaticStory() {
  return (
    <div className="relative w-full overflow-x-clip pb-12 sm:pb-16">
      {/* 2D Layered Parallax Background Graphic */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        {/* Layer 1: Warm Golden Hour Sky */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F3D7B5] via-[#E8C5A5] to-[#FBF1DC] dark:from-[#24140B] dark:via-[#3B2416] dark:to-[#1B120C]" />

        {/* Layer 2: Distant Chennai Skyline / Silhouettes */}
        <div
          className="absolute bottom-0 left-0 right-0 h-96 opacity-15 dark:opacity-10"
          style={{
            backgroundImage: `radial-gradient(ellipse at bottom, #C0462B 0%, transparent 70%)`,
          }}
        />

        {/* Layer 3: Stylized 2D Bus Route Track Line */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1 border-r-2 border-dashed border-turmeric/30 opacity-60" />
      </div>

      {/* Real HTML Content Flow */}
      <div className="relative z-10">
        {/* Hero Stop 0 */}
        <HeroStop />

        {/* Story Chapter Stops 1 to 9 */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-16">
          {storyContent.stops.map((chapter) => (
            <ChapterStopCard key={chapter.id} chapter={chapter} />
          ))}
        </div>

        {/* The Victory Path Continues with Thalapathy (Directly after Stage 9 Cinema) */}
        <VictoryPathSection />

        {/* Stop 10: Gallery & Before/After */}
        <GallerySection />

        {/* Stop 11: Final Contact Hub */}
        <ContactSection />
      </div>

      {/* Next Stop Strip */}
      <NextStopStrip />
    </div>
  );
}
