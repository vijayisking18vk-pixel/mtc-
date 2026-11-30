'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { storyContent } from '@/content/story';
import { FileText, MapPin, Tag } from 'lucide-react';

export function GallerySection() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'service' | 'relief' | 'cadres'>('all');

  const filteredItems = storyContent.galleryData.filter(
    (item) => filter === 'all' || item.category === filter
  );

  const categoryLabels: Record<string, { ta: string; en: string }> = {
    service: { ta: 'மக்கள் நலப்பணி', en: 'Welfare Scheme' },
    relief: { ta: 'பேரிடர் நிவாரணம்', en: 'Disaster Relief' },
    cadres: { ta: 'களத் தோழமை', en: 'Cadre Initiative' },
  };

  return (
    <section 
      id="gallery" 
      data-stop-index="10"
      data-stop-id="stop-10-gallery"
      className="w-full max-w-4xl mx-auto px-4 sm:px-6 my-12 sm:my-20 scroll-mt-24 sm:scroll-mt-28"
      aria-label="Stop 10: Ground Archives & Civic Action"
    >
      {/* Section Header */}
      <div className="text-center mb-8 sm:mb-12">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-turmeric/15 text-terracotta dark:text-turmeric text-xs font-bold font-mono">
          <FileText className="w-3.5 h-3.5" />
          STOP #10 · {lang === 'ta' ? 'கள ஆவணங்கள்' : 'GROUND ARCHIVES'}
        </span>
        <h2 className="font-displayTa text-2xl sm:text-3xl md:text-4xl font-bold text-teak dark:text-cream mt-2 sm:mt-3 tracking-tight">
          {lang === 'ta' ? 'களப் பணிகள் & சமூக ஆவணக் குறிப்புகள்' : 'Ground Dispatches & Civic Field Records'}
        </h2>
        <p className="text-xs sm:text-base text-teak/70 dark:text-clay/90 max-w-2xl mx-auto mt-2 px-2 font-bodyTa leading-relaxed">
          {lang === 'ta'
            ? 'கொளத்தூர் தொகுதியில் அடிப்படைத் தேவைகளுக்காகவும் அவசரக் காலங்களிலும் ஆற்றிய நேரடி களப்பணிகள் மற்றும் மக்கள் சேவைக் குறிப்புகள்.'
            : 'Documented field records of direct civic welfare, relief operations, and grassroots community service across Kolathur.'}
        </p>

        {/* Minimal Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-5 sm:mt-7">
          {[
            { id: 'all', label: { ta: 'அனைத்து பதிவுகள்', en: 'All Records' } },
            { id: 'service', label: { ta: 'மக்கள் நலப்பணிகள்', en: 'Welfare Schemes' } },
            { id: 'relief', label: { ta: 'வெள்ள நிவாரணம்', en: 'Flood Relief' } },
            { id: 'cadres', label: { ta: 'களத் தோழமை', en: 'With Cadres' } },
          ].map((cat) => {
            const isActive = filter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id as any)}
                className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-turmeric active:scale-95 ${
                  isActive
                    ? 'bg-terracotta text-cream shadow-sm'
                    : 'bg-clay/10 text-teak dark:text-cream hover:bg-clay/20 border border-clay/30'
                }`}
              >
                {t(cat.label)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pure Text Archives: No colored placeholder boxes */}
      <div className="divide-y divide-clay/20 dark:divide-clay/15 border-t border-b border-clay/20 dark:divide-clay/15">
        {filteredItems.map((item, index) => {
          const catLabel = categoryLabels[item.category] || { ta: item.category, en: item.category };
          const itemNumber = String(index + 1).padStart(2, '0');

          return (
            <article 
              key={item.id}
              className="py-6 sm:py-8 group transition-colors first:pt-6 last:pb-6"
            >
              {/* Record Metadata Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-clay/80 dark:text-clay/70 mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-terracotta dark:text-turmeric font-bold tracking-wider">
                    RECORD #{itemNumber}
                  </span>
                  <span className="text-clay/40">·</span>
                  <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-teak/70 dark:text-cream/70 font-sans font-medium">
                    <Tag className="w-3 h-3 text-terracotta dark:text-turmeric" />
                    {t(catLabel)}
                  </span>
                </div>

                {item.location && (
                  <div className="inline-flex items-center gap-1 text-[11px] text-teak/60 dark:text-cream/60">
                    <MapPin className="w-3 h-3 text-clay" />
                    <span>{t(item.location)}</span>
                  </div>
                )}
              </div>

              {/* Title */}
              <h3 className="font-displayTa text-lg sm:text-xl md:text-2xl font-bold text-teak dark:text-cream leading-snug">
                {t(item.title)}
              </h3>

              {/* Detailed Narrative */}
              <p className="font-bodyTa text-sm sm:text-base text-teak/80 dark:text-cream/85 leading-relaxed mt-2 sm:mt-2.5 max-w-3xl">
                {t(item.caption)}
              </p>

              {/* Field Note / Impact Highlight */}
              {item.impact && (
                <div className="mt-3 flex items-start gap-2 text-xs sm:text-sm font-bodyTa text-terracotta dark:text-turmeric bg-turmeric/10 dark:bg-turmeric/5 px-3 py-2 rounded-md border-l-2 border-terracotta dark:border-turmeric">
                  <span className="font-bold shrink-0">
                    {lang === 'ta' ? 'களக் குறிப்பு:' : 'Field Note:'}
                  </span>
                  <span>{t(item.impact)}</span>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* End of Archive Dispatch */}
      <div className="mt-8 sm:mt-10 text-center">
        <a
          href="#stop-11"
          onClick={(e) => {
            e.preventDefault();
            const elem = document.getElementById('contact') || document.querySelector('[data-stop-index="11"]');
            if (elem) elem.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-terracotta dark:text-turmeric hover:underline focus:outline-none focus:ring-2 focus:ring-turmeric rounded-full px-4 py-2 bg-turmeric/10 hover:bg-turmeric/20 transition-all cursor-pointer"
        >
          <span>
            {lang === 'ta'
              ? '↓ அடுத்த நிறுத்தம்: இறங்குமிடம் (மக்கள் குறைதீர்வு)'
              : '↓ Next Stop: Terminus (Public Grievances)'}
          </span>
        </a>
      </div>
    </section>
  );
}
