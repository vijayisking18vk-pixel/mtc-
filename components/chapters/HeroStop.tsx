'use client';

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import { useScrollRoute } from '@/lib/ScrollContext';
import { storyContent } from '@/content/story';
import { siteConfig } from '@/config/site';
import { ChennaiSceneryStrip } from '@/components/ui/ChennaiSceneryStrip';
import { Shield } from 'lucide-react';

const VIDEO_START_TIME = 0.2; // Start from 0.2s strictly per user instruction

export function HeroStop() {
  const { lang, t } = useLanguage();
  const { jumpToStop, isReducedMotion } = useScrollRoute();
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const targetTimeRef = useRef(VIDEO_START_TIME);
  const currentTimeRef = useRef(VIDEO_START_TIME);

  // Link scroll progress across the hero pinned runway
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  // Buttery-smooth cinematic video scrubbing using continuous 60fps LERP interpolation with iOS WebKit safeguards
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();
    try {
      video.currentTime = VIDEO_START_TIME;
    } catch {
      // Safe fallback
    }

    let rafId: number | null = null;
    let isRunning = true;
    let lastSeekTime = 0;

    // Listen to scroll progress updates and update target seek time smoothly
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      if (isReducedMotion) return;
      const scrubRatio = Math.min(1, Math.max(0, latest / 0.46));
      const duration = video.duration || 5.035;
      targetTimeRef.current = VIDEO_START_TIME + scrubRatio * (duration - VIDEO_START_TIME);
    });

    // Continuous LERP smoothing loop with iOS AVPlayer seek-lock prevention
    const smoothLoop = (now: number) => {
      if (!isRunning) return;

      if (video && video.readyState >= 2 && !video.seeking) {
        // Throttle seeks on touch / mobile devices to prevent AVPlayer decoder thrashing
        if (now - lastSeekTime >= 30) {
          const diff = targetTimeRef.current - currentTimeRef.current;
          if (Math.abs(diff) > 0.003) {
            currentTimeRef.current += diff * 0.18; // Smooth inertia interpolation
            if (Math.abs(video.currentTime - currentTimeRef.current) > 0.015) {
              try {
                video.currentTime = currentTimeRef.current;
                lastSeekTime = now;
              } catch {
                // Ignore seek throttling
              }
            }
          }
        }
      }

      rafId = requestAnimationFrame(smoothLoop);
    };

    rafId = requestAnimationFrame(smoothLoop);

    return () => {
      isRunning = false;
      unsubscribe();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [scrollYProgress, isReducedMotion]);

  // Framer Motion transforms for pinned scroll storytelling:
  // 1. Initial subtle scroll cue that disappears on first scroll
  const hintOpacity = useTransform(scrollYProgress, [0, 0.05], [0.75, 0]);

  // 2. Video scaling / docking when scroll animation finishes
  const videoScale = useTransform(scrollYProgress, [0.44, 0.68], [1, 0.82]);
  const videoY = useTransform(scrollYProgress, [0.44, 0.68], [0, -12]);

  // 3. Move-in transition for the text and hero portrait under the video
  const contentOpacity = useTransform(scrollYProgress, [0.46, 0.68], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.46, 0.68], [35, 0]);
  const contentScale = useTransform(scrollYProgress, [0.46, 0.68], [0.97, 1]);
  const contentPointerEvents = useTransform(scrollYProgress, (v) => (v >= 0.5 ? 'auto' : 'none'));

  return (
    <section
      ref={heroRef}
      id="hero"
      data-stop-index="0"
      className="relative w-full h-[270vh] sm:h-[290vh] bg-cream text-teak"
      aria-label="Introduction - MTC N. Thaniga"
    >
      {/* Pinned Viewport Container (Sticky until scroll animation completes and runway ends) */}
      <div className="sticky top-0 w-full h-screen max-h-[100svh] overflow-hidden flex flex-col justify-between items-center px-4 sm:px-6 pt-12 sm:pt-20 pb-4 sm:pb-10 bg-cream">
        
        {/* Warm Ambient Radial Glow (Brand Guidelines Turmeric & Terracotta) */}
        <div
          className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[400px] sm:h-[600px] bg-gradient-to-tr from-turmeric/25 via-terracotta/15 to-clay/20 blur-3xl rounded-full opacity-70" />
        </div>

        {/* Main Center Content Wrapper */}
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center my-auto relative z-10">
          
          {/* 1. CINEMATIC BUS ROUTE VIDEO WINDOW (Scroll-Driven, Pure Video with Vijay's photo placed small above the center star) */}
          <motion.div
            style={{ scale: videoScale, y: videoY }}
            className="w-full max-w-3xl mx-auto flex justify-center transition-transform duration-100 ease-out shrink-0 relative transform-gpu will-change-transform"
          >
            <div className="relative w-full h-28 sm:h-44 md:h-52 lg:h-56 rounded-2xl sm:rounded-3xl overflow-hidden border-3 sm:border-4 border-turmeric bg-terracotta-dark shadow-2xl ring-2 ring-terracotta/40">
              <video
                ref={videoRef}
                src="/hero-bus-route.mp4"
                muted
                playsInline
                autoPlay={false}
                preload="auto"
                onLoadedMetadata={() => {
                  if (videoRef.current) {
                    videoRef.current.currentTime = VIDEO_START_TIME;
                  }
                }}
                className="w-full h-full object-cover object-center pointer-events-none"
              />

              {/* Small photo of Thalapathy Vijay placed right over the 4-sided star in the bottom right of the video */}
              <div className="absolute bottom-0 sm:bottom-2.5 right-2.5 sm:right-4 z-20 pointer-events-none">
                <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-turmeric bg-terracotta-dark shadow-xl ring-2 ring-terracotta/60">
                  <Image
                    src="/vijay.png"
                    alt="Thalapathy Vijay - TVK President"
                    fill
                    priority
                    sizes="(max-width: 640px) 36px, 40px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* 2. REVEALED CONTENT UNDER VIDEO: CLEAN, NON-REPETITIVE TYPOGRAPHY & PROPER HERO PORTRAIT */}
          <motion.div
            style={{
              opacity: contentOpacity,
              y: contentY,
              scale: contentScale,
              pointerEvents: contentPointerEvents,
            }}
            className="w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-6 md:gap-10 mt-2 sm:mt-4 transform-gpu will-change-transform"
          >
            {/* A. Left Block / Column: Leader Identity, Single Sub-line, Credentials & Link */}
            <div className="w-full md:w-7/12 flex flex-col items-center md:items-start text-center md:text-left">
              
              {/* Leader Name (Single Primary Name in Active Language - No Redundant Duplication) */}
              <h1 className="mb-0.5 sm:mb-1 leading-tight">
                {lang === 'ta' ? (
                  <span className="font-displayTa text-2xl sm:text-4xl lg:text-5xl font-bold text-terracotta tracking-normal block">
                    MTC N. தணிகா
                  </span>
                ) : (
                  <span className="font-displayEn text-2xl sm:text-4xl lg:text-5xl font-black text-terracotta tracking-tight block">
                    MTC N. THANIGA
                  </span>
                )}
              </h1>

              {/* Sub-line (Clean single-language line, neat spacing) */}
              <p className="font-displayTa text-xs sm:text-base text-terracotta font-bold mb-2 sm:mb-3">
                {lang === 'ta' ? 'கொளத்தூரின் வழித்துணை' : 'Kolathur’s Fellow Traveller'}
              </p>

              {/* Credentials / Badges (Clean TVK Secretary Badge - TVK Maroon with TVK Gold Border) */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2.5 sm:mb-3.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-terracotta text-turmeric border-2 border-turmeric text-xs sm:text-sm font-mono font-bold shadow-md">
                  <Shield className="w-3.5 h-3.5 text-turmeric shrink-0" />
                  <span>{lang === 'ta' ? 'த.வெ.க. மாவட்டச் செயலாளர்' : 'TVK District Secretary'}</span>
                </div>
              </div>

              {/* Core Mission Statement (Concise, authentic, readable) */}
              <p className="text-xs sm:text-sm text-teak/85 font-bodyTa leading-relaxed max-w-md mb-3 hidden md:block">
                {lang === 'ta'
                  ? 'மாநகரப் பேருந்து ஓட்டிய கரங்கள் இன்று மக்களுக்காக உழைக்கின்றன; மக்களோடு மக்களாக உயர்ந்த எளிய உழைப்பாளி.'
                  : 'The hand that drove the city bus now labours for the people. An ordinary working man who became a leader without ever leaving the people.'}
              </p>

              {/* Desktop "Scroll for more" Button (TVK Maroon and Gold - in left block on desktop) */}
              <button
                onClick={() => jumpToStop(1)}
                className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-terracotta hover:bg-terracotta-dark text-turmeric hover:text-white border-2 border-turmeric text-xs font-mono font-bold transition-all shadow-md active:scale-95 cursor-pointer"
                aria-label="Scroll for more"
              >
                <span>{lang === 'ta' ? 'மேலும் தொடர கீழே உருட்டவும்' : 'Scroll for more'}</span>
                <span className="text-turmeric font-bold text-xs">↓</span>
              </button>
            </div>

            {/* B. Right Block: Frameless Transparent Portrait of Thaniga (Seamlessly blends into background) */}
            <div className="w-full md:w-5/12 flex flex-col justify-center items-center md:items-end relative mt-1 sm:mt-2 md:mt-0">
              {/* Soft warm TVK Gold ambient radial glow behind the silhouette */}
              <div 
                className="absolute inset-0 bg-radial from-turmeric/25 via-terracotta/10 to-transparent blur-2xl rounded-full pointer-events-none scale-95" 
                aria-hidden="true" 
              />
              
              <div className="relative w-[195px] sm:w-[235px] md:w-[280px] lg:w-[325px] aspect-[462/460] transition-transform duration-300 hover:scale-[1.02]">
                <Image
                  src="/hero-thaniga.png"
                  alt="MTC N. Thaniga - Chennai North West District Secretary, TVK"
                  fill
                  priority
                  sizes="(max-width: 640px) 195px, (max-width: 768px) 280px, 325px"
                  className="object-contain object-bottom drop-shadow-[0_10px_20px_rgba(128,0,0,0.15)]"
                />
              </div>

              {/* Mobile "Scroll for more" Button: Rendered directly BELOW the photo */}
              <button
                onClick={() => jumpToStop(1)}
                className="md:hidden mt-2 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-terracotta hover:bg-terracotta-dark text-turmeric hover:text-white border-2 border-turmeric text-xs font-mono font-bold transition-all shadow-lg active:scale-95 cursor-pointer z-20"
                aria-label="Scroll for more"
              >
                <span>{lang === 'ta' ? 'மேலும் தொடர கீழே உருட்டவும்' : 'Scroll for more'}</span>
                <span className="text-turmeric font-bold text-xs">↓</span>
              </button>
            </div>
          </motion.div>

        </div>

        {/* Floating Scroll Cue at initial entrance (Vanishes on first scroll - Prominent and Tappable) */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute bottom-12 sm:bottom-10 flex flex-col items-center gap-1.5 pointer-events-auto z-30"
          aria-hidden="true"
        >
          <button
            onClick={() => jumpToStop(1)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terracotta hover:bg-terracotta-dark text-turmeric hover:text-white border-2 border-turmeric text-xs font-mono font-bold shadow-xl active:scale-95 cursor-pointer transition-all"
            aria-label="Scroll for more"
          >
            <span>{lang === 'ta' ? 'மேலும் தொடர கீழே உருட்டவும்' : 'Scroll for more'}</span>
            <span className="text-turmeric font-bold text-xs animate-bounce">↓</span>
          </button>
        </motion.div>

        {/* Chennai Scenery Silhouette Strip at Bottom (Desktop / Tablet only to preserve vertical clearance on mobile) */}
        <div className="w-full shrink-0 max-h-7 sm:max-h-8 overflow-hidden opacity-80 pointer-events-none select-none hidden sm:block">
          <ChennaiSceneryStrip />
        </div>

      </div>
    </section>
  );
}
