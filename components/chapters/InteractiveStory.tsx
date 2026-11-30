'use client';

import React from 'react';
import { HeroStop } from './HeroStop';
import { ChapterStopCard } from './ChapterStopCard';
import { GallerySection } from '@/components/gallery/GallerySection';
import { ContactSection } from '@/components/form/ContactSection';
import { VictoryPathSection } from './VictoryPathSection';
import { NextStopStrip } from '@/components/ui/NextStopStrip';
import { storyContent } from '@/content/story';

export function InteractiveStory() {
  return (
    <div className="relative w-full overflow-x-clip pb-12 sm:pb-16">
      {/* Warm Ambient Background without 3D WebGL */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        {/* Soft Chennai Golden Hour Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FBF1DC] via-[#F6E7CB] to-[#FBF1DC] dark:from-[#24140B] dark:via-[#2F1A0F] dark:to-[#1B120C]" />
        
        {/* Subtle radial warmth behind main content */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-turmeric/5 dark:bg-turmeric/10 blur-3xl pointer-events-none" />
        <div className="absolute top-3/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-terracotta/5 dark:bg-terracotta/10 blur-3xl pointer-events-none" />
      </div>

      {/* Real HTML Story Flow */}
      <div className="relative z-10 w-full">
        {/* Stop 0: Hero Section */}
        <HeroStop />

        {/* Story Chapter Stops 1 to 9 (Paper Bus Ticket Cards) */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-16">
          {storyContent.stops.map((chapter) => (
            <ChapterStopCard key={chapter.id} chapter={chapter} />
          ))}
        </div>

        {/* The Victory Path Continues with Thalapathy (Directly after Stage 9 Cinema) */}
        <VictoryPathSection />

        {/* Stop 10: Ground Archives */}
        <GallerySection />

        {/* Stop 11: Final Grievance Hub & Direct Contact */}
        <ContactSection />
      </div>

      {/* Persistent Bus Next-Stop Announcement Strip */}
      <NextStopStrip />
    </div>
  );
}
