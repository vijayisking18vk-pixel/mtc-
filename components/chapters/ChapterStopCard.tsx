'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { StoryChapter } from '@/content/story';
import { useLanguage } from '@/lib/LanguageContext';
import { useScrollRoute } from '@/lib/ScrollContext';
import { BusStopSign } from './BusStopSign';
import { 
  Calendar,
  MapPin,
  Wrench, 
  Paintbrush, 
  Lightbulb, 
  Hammer, 
  Bus, 
  Award, 
  Heart, 
  CheckCircle2, 
  BookOpen, 
  Users, 
  Film, 
  ChevronDown, 
  ChevronUp, 
  Flag,
  ZoomIn,
  X
} from 'lucide-react';

export function ChapterStopCard({ chapter }: { chapter: StoryChapter }) {
  const { lang, t } = useLanguage();
  const { activeStopIndex } = useScrollRoute();
  const [isExpanded, setIsExpanded] = useState(false);
  const [activePhoto, setActivePhoto] = useState<{ src: string; alt: string; caption?: string } | null>(null);
  const isActive = activeStopIndex === chapter.stopNumber;

  const renderChipIcon = (iconName?: string) => {
    switch (iconName) {
      case 'calendar':
        return <Calendar className="w-3.5 h-3.5 text-turmeric shrink-0" />;
      case 'map-pin':
        return <MapPin className="w-3.5 h-3.5 text-turmeric shrink-0" />;
      case 'bulb':
        return <Lightbulb className="w-3.5 h-3.5 text-turmeric shrink-0" />;
      case 'hammer':
        return <Hammer className="w-3.5 h-3.5 text-turmeric shrink-0" />;
      case 'brush':
        return <Paintbrush className="w-3.5 h-3.5 text-turmeric shrink-0" />;
      case 'spanner':
      case 'tool':
        return <Wrench className="w-3.5 h-3.5 text-turmeric shrink-0" />;
      case 'flag':
        return <Flag className="w-3.5 h-3.5 text-turmeric shrink-0" />;
      case 'award':
        return <Award className="w-3.5 h-3.5 text-turmeric shrink-0" />;
      case 'bus':
        return <Bus className="w-3.5 h-3.5 text-turmeric shrink-0" />;
      case 'heart':
        return <Heart className="w-3.5 h-3.5 text-turmeric shrink-0" />;
      case 'check':
        return <CheckCircle2 className="w-3.5 h-3.5 text-turmeric shrink-0" />;
      case 'book':
        return <BookOpen className="w-3.5 h-3.5 text-turmeric shrink-0" />;
      case 'users':
        return <Users className="w-3.5 h-3.5 text-turmeric shrink-0" />;
      default:
        return null;
    }
  };

  const serialCode = `MTC-ST-0${chapter.stopNumber}`;

  return (
    <section
      id={chapter.id}
      data-stop-index={chapter.stopNumber}
      data-stop-id={chapter.id}
      className="relative w-full max-w-3xl mx-auto my-10 sm:my-16 scroll-mt-24 sm:scroll-mt-28"
      aria-label={`Stop ${chapter.stopNumber}: ${t(chapter.destinationTitle)}`}
    >
      {/* 1. Flat SVG Bus Stop Sign header above each chapter */}
      <BusStopSign
        stopNumber={chapter.stopNumber}
        yearOrStop={chapter.yearOrStop}
        destinationTitle={chapter.destinationTitle}
      />

      {/* 2. Paper Bus Ticket Card Container */}
      <article
        className={`bus-ticket relative pl-6 sm:pl-8 pr-4 sm:pr-8 py-5 sm:py-7 bg-[#FFFDF9] dark:bg-[#2D190E] border-2 transition-all duration-300 ${
          isActive
            ? 'border-turmeric shadow-[0_8px_30px_rgba(240,168,28,0.22)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)]'
            : 'border-clay/50 dark:border-clay/30 hover:border-clay'
        }`}
      >
        {/* Left Perforated Stub Edge */}
        <div className="perforated-edge" aria-hidden="true" />

        {/* Punched Hole Mark (scales and lights up when this stop is active) */}
        <div
          className={`punched-hole absolute top-4 sm:top-5 right-4 sm:right-6 transition-all duration-300 flex items-center justify-center ${
            isActive ? 'ring-2 ring-turmeric/80 scale-110 shadow-sm' : 'opacity-80'
          }`}
          title={isActive ? 'Ticket Punched - Active Stop' : 'Ticket Stage Hole'}
        >
          {isActive && <span className="w-1.5 h-1.5 rounded-full bg-turmeric animate-ping" />}
        </div>

        {/* Ticket Top Meta: Fare Stage & Serial Code */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs font-mono text-clay pb-2.5 sm:pb-3 border-b border-dashed border-clay/40 pr-8">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-turmeric/20 text-terracotta dark:text-turmeric font-bold">
              {lang === 'ta' ? `நிலை ${chapter.stopNumber}` : `STAGE ${chapter.stopNumber}`}
            </span>
            <span>•</span>
            <span className="font-semibold text-teak/70 dark:text-cream/70">
              {lang === 'ta' ? 'கட்டணம்: மக்கள் சேவை' : 'FARE: PEOPLE’S SERVICE'}
            </span>
          </div>
          <span className="font-mono text-clay/80 tracking-widest uppercase">
            {serialCode}
          </span>
        </div>

        {/* Headline: Max 8 words */}
        <h3 className="font-displayTa text-xl sm:text-2xl md:text-3xl font-bold text-terracotta dark:text-turmeric mt-3.5 sm:mt-4 mb-2 leading-tight">
          {t(chapter.headline)}
        </h3>

        {/* Short Line: Max 18 words scannable text */}
        <p className="text-sm sm:text-base md:text-lg text-teak/90 dark:text-cream/90 font-bodyTa font-medium leading-relaxed mb-4 sm:mb-5">
          {t(chapter.shortLine)}
        </p>

        {/* Statistical Counters (Amber LED) */}
        {chapter.counters && chapter.counters.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3 my-4">
            {chapter.counters.map((c, cIdx) => (
              <div
                key={cIdx}
                className="p-3 rounded-xl bg-teak-dark/95 border border-turmeric/50 shadow-inner flex flex-col justify-center"
              >
                <div className="led-matrix text-2xl sm:text-3xl font-bold font-mono">
                  {c.value}
                  {c.suffix && (
                    <span className="text-xs sm:text-sm font-sans ml-1 text-turmeric font-bold">
                      {c.suffix}
                    </span>
                  )}
                </div>
                <div className="text-[11px] sm:text-xs text-clay font-medium mt-0.5">
                  {t(c.label)}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Scannable Fact Chips */}
        {chapter.chips && chapter.chips.length > 0 && (
          <div className="flex flex-wrap gap-2 my-3">
            {chapter.chips.map((chip, chipIdx) => (
              <div
                key={chipIdx}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg bg-cream/70 dark:bg-teak/50 border border-clay/40 text-[11px] sm:text-xs font-semibold text-teak dark:text-cream shadow-2xs"
              >
                {renderChipIcon(chip.icon)}
                <span>{t(chip.label)}</span>
              </div>
            ))}
          </div>
        )}

        {/* Embedded Authentic Photographs */}
        {chapter.images && chapter.images.length > 0 && (
          <div className="my-5 pt-2">
            <div
              className={
                chapter.images.length === 1
                  ? 'w-full'
                  : 'grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4'
              }
            >
              {chapter.images.map((img, imgIdx) => (
                <div
                  key={imgIdx}
                  onClick={() =>
                    setActivePhoto({
                      src: img.src,
                      alt: t(img.alt),
                      caption: img.caption ? t(img.caption) : undefined,
                    })
                  }
                  className={`group relative overflow-hidden rounded-2xl border-2 border-clay/60 dark:border-clay/40 bg-teak-dark/5 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer ${
                    chapter.images && chapter.images.length === 1
                      ? 'h-64 sm:h-80 md:h-96'
                      : 'h-64 sm:h-72 md:h-80'
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={t(img.alt)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    className={`object-cover ${img.objectPosition || 'object-center'} group-hover:scale-105 transition-transform duration-500`}
                    priority={chapter.stopNumber === 5}
                  />

                  {/* Gradient shade for legible caption */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                  {/* Zoom indicator icon */}
                  <div className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5 text-turmeric" />
                  </div>

                  {/* Caption Strip */}
                  {img.caption && (
                    <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-3.5 text-white">
                      <p className="text-xs sm:text-sm font-semibold font-bodyTa leading-snug drop-shadow-md">
                        {t(img.caption)}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SPECIAL STOP 5: Cinematic Driver Route Plate */}
        {chapter.stopNumber === 5 && (
          <div className="my-4 p-3.5 sm:p-4 rounded-xl bg-teak-dark text-cream border border-turmeric/50 shadow-inner">
            <div className="flex items-center justify-between text-[10px] sm:text-xs font-mono text-turmeric pb-2 border-b border-turmeric/30">
              <span className="flex items-center gap-1.5">
                <Bus className="w-3.5 h-3.5 text-turmeric shrink-0" />
                <span>MTC PERAMBUR DEPOT · ROUTE 46</span>
              </span>
              <span>NIGHT SHIFT</span>
            </div>
            <p className="font-displayTa text-base sm:text-lg md:text-xl font-bold text-turmeric mt-2 mb-1 leading-snug">
              {lang === 'ta'
                ? 'சென்னை சாலைகளில் விடியலை நோக்கி பயணித்த இரவுகள்'
                : 'Nights Driving Towards Dawn on Chennai Arteries'}
            </p>
            <p className="text-[11px] sm:text-xs text-clay leading-relaxed">
              {lang === 'ta'
                ? 'பயணிகளின் முகங்களில் தெரிந்த சிரமங்கள், மக்கள் சேவையின் தேவையை உணர்த்தின.'
                : 'Every commuter face mirrored the quiet dignity and unspoken hardships of working families.'}
            </p>
          </div>
        )}

        {/* SPECIAL STOP 6: Clean Vertical Route-Map Timeline of TVK Posts */}
        {chapter.timeline && chapter.timeline.length > 0 && (
          <div className="my-4 pt-3.5 border-t border-clay/30">
            <p className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-clay mb-3">
              {lang === 'ta' ? 'கழகப் பொறுப்புகள் வளர்ச்சிப் பாதை' : 'Leadership Progression Path'}
            </p>
            <div className="relative pl-5 sm:pl-6 space-y-3.5 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-turmeric">
              {chapter.timeline.map((item, tIdx) => (
                <div key={tIdx} className="relative">
                  <div className="absolute -left-[18.5px] sm:-left-[22.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-turmeric border-2 border-teak-dark" />
                  <span className="text-[10px] font-mono text-clay uppercase block leading-none">
                    STAGE {item.stage}
                  </span>
                  <h4 className="font-bold text-xs sm:text-sm md:text-base text-terracotta dark:text-turmeric leading-snug mt-0.5">
                    {t(item.post)}
                  </h4>
                  {item.jurisdiction && (
                    <p className="text-[11px] sm:text-xs text-teak/70 dark:text-clay">
                      {t(item.jurisdiction)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SPECIAL STOP 9: Two Small Cinema Ticket Stubs */}
        {chapter.films && chapter.films.length > 0 && (
          <div className="my-4 pt-3.5 border-t border-clay/30">
            <p className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-clay mb-2.5 flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5 text-turmeric" />
              <span>{lang === 'ta' ? 'திரைப்பட ரசனை' : 'Favourite Films'}</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              {chapter.films.map((film, fIdx) => (
                <div
                  key={fIdx}
                  className="p-3 rounded-xl bg-gradient-to-br from-cream/80 to-clay/30 dark:from-teak/70 dark:to-teak-dark/70 border border-turmeric/40 shadow-2xs"
                >
                  <p className="font-bold text-xs sm:text-sm text-teak dark:text-turmeric font-displayTa">
                    {t(film.title)}
                  </p>
                  <span className="inline-block mt-1 text-[10px] sm:text-[11px] font-mono text-terracotta dark:text-clay px-1.5 py-0.5 rounded bg-turmeric/15">
                    {t(film.tag)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Collapsible Accordion: "மேலும் / More" for Deeper Narrative */}
        {chapter.moreDetails && (
          <div className="mt-4 pt-3 border-t border-dashed border-clay/40">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-terracotta dark:text-turmeric hover:underline focus:outline-none focus:ring-1 focus:ring-turmeric rounded px-1.5 py-0.5 -ml-1.5 transition-colors"
              aria-expanded={isExpanded}
            >
              <span>{t(chapter.moreDetails.summary)}</span>
              <span className="text-[10px] text-clay font-normal">
                ({isExpanded ? (lang === 'ta' ? 'மறைக்க' : 'Hide') : (lang === 'ta' ? 'மேலும் காண்க' : 'View more')})
              </span>
              {isExpanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="overflow-hidden mt-2.5"
                >
                  <div className="p-3 sm:p-3.5 rounded-xl bg-cream/50 dark:bg-teak/30 border border-clay/30 space-y-2">
                    {chapter.moreDetails.items.map((item, itIdx) => (
                      <p
                        key={itIdx}
                        className="text-xs sm:text-sm text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed flex items-start gap-2"
                      >
                        <span className="text-turmeric mt-1 shrink-0">•</span>
                        <span>{t(item)}</span>
                      </p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Ticket Bottom Perforation & Conductor Stamp */}
        <div className="mt-5 pt-3 border-t border-dashed border-clay/40 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-clay">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-turmeric/80" />
            <span>{lang === 'ta' ? 'மக்கள் தடம் · கொளத்தூர்' : 'MTC · KOLATHUR'}</span>
          </div>
          <span className="text-terracotta dark:text-turmeric font-bold truncate">
            {lang === 'ta' ? 'MTC N. தணிகா' : 'MTC N. THANIGA'}
          </span>
        </div>
      </article>

      {/* Lightbox Preview Modal for authentic images */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-sm"
          >
            <div
              className="relative max-w-3xl w-full max-h-[90vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActivePhoto(null)}
                className="absolute -top-10 right-0 sm:right-2 p-1.5 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative w-full h-[65vh] sm:h-[75vh] rounded-2xl overflow-hidden border-2 border-turmeric shadow-2xl bg-black">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  className="object-contain"
                />
              </div>
              {activePhoto.caption && (
                <p className="text-xs sm:text-sm text-center text-amber-100 font-bodyTa mt-3 px-4 drop-shadow">
                  {activePhoto.caption}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Named alias for clarity
export { ChapterStopCard as BusTicketCard };
