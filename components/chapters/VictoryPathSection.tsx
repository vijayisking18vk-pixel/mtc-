'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/lib/LanguageContext';
import { storyContent } from '@/content/story';
import { Shield, Sparkles, Award, ArrowDown } from 'lucide-react';

export function VictoryPathSection() {
  const { lang, t } = useLanguage();
  const vp = storyContent.victoryPath;

  const scrollToNext = () => {
    const elem = document.getElementById('gallery') || document.querySelector('[data-stop-index="10"]');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="victory-path"
      data-stop-id="stop-victory-path"
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 my-16 sm:my-24 scroll-mt-24 sm:scroll-mt-28"
      aria-label="The Victory Path Continues with Thalapathy"
    >
      {/* Section Header */}
      <div className="text-center mb-8 sm:mb-12">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-turmeric/20 text-terracotta dark:text-turmeric text-xs font-bold font-mono border border-turmeric/40">
          <Sparkles className="w-3.5 h-3.5 text-turmeric" />
          {t(vp.badge)}
        </span>
        <h2 className="font-displayTa text-2xl sm:text-3xl md:text-4xl font-bold text-teak dark:text-cream mt-2 sm:mt-3 tracking-tight">
          {t(vp.title)}
        </h2>
        <p className="text-xs sm:text-base text-teak/70 dark:text-clay/90 max-w-2xl mx-auto mt-2 px-2 font-bodyTa leading-relaxed">
          {t(vp.subtitle)}
        </p>
      </div>

      {/* 2 Iconic Photos with Thalapathy Vijay */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-12">
        {vp.photos.map((photo) => (
          <article
            key={photo.id}
            className="group rounded-2xl overflow-hidden border-2 border-clay/40 bg-[#FFFDF9] dark:bg-[#2D190E] shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
          >
            {/* Real Photograph */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-teak-dark">
              <Image
                src={photo.src}
                alt={t(photo.alt)}
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-turmeric text-terracotta font-mono text-[11px] sm:text-xs font-black border border-white/60 shadow-lg">
                  <Award className="w-3.5 h-3.5 text-terracotta" />
                  {t(photo.tag)}
                </span>
              </div>
            </div>

            {/* Photo Narrative */}
            <div className="p-4 sm:p-5">
              <h3 className="font-displayTa text-lg sm:text-xl font-bold text-teak dark:text-cream leading-snug">
                {t(photo.title)}
              </h3>
              <p className="font-bodyTa text-xs sm:text-sm text-teak/80 dark:text-cream/80 leading-relaxed mt-2">
                {t(photo.caption)}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Culminating Leadership Commitment Card */}
      <div className="relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#800000] via-[#5A0000] to-[#380000] text-cream border-2 border-turmeric shadow-2xl overflow-hidden mb-8 ring-2 ring-turmeric/30">
        {/* Subtle Decorative TVK Gold / Maroon Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-turmeric/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-turmeric/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="w-full md:w-3/4 space-y-2 sm:space-y-3 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-widest uppercase text-turmeric">
              <Shield className="w-3.5 h-3.5 text-turmeric" />
              {lang === 'ta' ? 'கொளத்தூர் மக்களின் நம்பிக்கையோடு' : 'With the Trust of Kolathur'}
            </span>
            <blockquote className="font-displayTa text-base sm:text-lg md:text-xl font-bold text-cream leading-relaxed">
              &ldquo;{t(vp.quote)}&rdquo;
            </blockquote>
            <p className="font-mono text-xs sm:text-sm text-turmeric font-semibold">
              {t(vp.leader)}
            </p>
          </div>

          <div className="w-full md:w-1/4 flex flex-col items-center justify-center shrink-0">
            <button
              onClick={scrollToNext}
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-turmeric text-terracotta hover:bg-turmeric-light font-mono text-xs font-black transition-all shadow-lg active:scale-95 cursor-pointer border border-white/40"
              aria-label="Continue to Stop 10 Ground Archives"
            >
              <span>{lang === 'ta' ? 'அடுத்து: கள ஆவணங்கள்' : 'Next: Archives'}</span>
              <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform text-terracotta" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
