'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import { useScrollRoute } from '@/lib/ScrollContext';
import { storyContent } from '@/content/story';
import { siteConfig } from '@/config/site';
import { Menu, X, Sun, Moon, Bus, Navigation, Languages } from 'lucide-react';

const stopDestinations = [
  { ta: "மக்கள் சேவை ➜ கொளத்தூர்", en: "SERVICE ➜ KOLATHUR" },
  { ta: "எழும்பூர் (1983)", en: "EGMORE (1983)" },
  { ta: "பள்ளி நாட்கள்", en: "SCHOOL DAYS" },
  { ta: "கைவினை & உழைப்பு", en: "HANDCRAFT & LABOUR" },
  { ta: "ரசிகர் மன்றம் (1998)", en: "RASIGAR MANDRAM (1998)" },
  { ta: "சாரதி இருக்கை (MTC)", en: "THE DRIVER'S SEAT (MTC)" },
  { ta: "கழகப் பொறுப்புகள் (த.வெ.க)", en: "TVK RESPONSIBILITIES" },
  { ta: "மக்கள் சேவை & நிவாரணம்", en: "SERVICE & RELIEF" },
  { ta: "தொண்டர்களுடன்", en: "WITH THE CADRES" },
  { ta: "அரசியலுக்கு அப்பால்", en: "BEYOND THE STAGE" },
  { ta: "கள ஆவணங்கள்", en: "GROUND ARCHIVES" },
  { ta: "இறங்குமிடம் ➜ குறைதீர்ப்பு", en: "TERMINUS ➜ GRIEVANCE HUB" },
  { ta: "தளபதியுடன் வெற்றிப் பயணம்", en: "THE VICTORY PATH" },
];

export function Header() {
  const pathname = usePathname();
  const { lang, setLang, toggleLang, t } = useLanguage();
  const { jumpToStop, activeStopIndex } = useScrollRoute();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Brand Guidelines: Force default to signature Turmeric & Terracotta Cream theme (#FBF1DC & #C0462B)
    try {
      localStorage.setItem('mtc_theme', 'light');
    } catch {}
    document.documentElement.classList.remove('dark');
    setIsDarkMode(false);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    try {
      if (nextDark) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('mtc_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('mtc_theme', 'light');
      }
    } catch {
      // Safe fallback
    }
  };

  const navItems: Array<{ label: { ta: string; en: string }; stop: number | string }> = [
    { label: { ta: "பயணப் பாதை", en: "Story" }, stop: 1 },
    { label: { ta: "மக்கள் சேவை", en: "Service" }, stop: 7 },
    { label: { ta: "வெற்றிப் பயணம்", en: "Victory Path" }, stop: "victory-path" },
    { label: { ta: "கள ஆவணங்கள்", en: "Ground Archives" }, stop: 10 },
    { label: { ta: "தொடர்பு", en: "Contact" }, stop: 11 },
  ];

  const handleNavClick = (stopNumber: number | string) => {
    setMobileMenuOpen(false);
    jumpToStop(stopNumber);
  };

  const isSubpage = pathname !== '/';
  const isVisible = isSubpage || isScrolled;

  const currentDestination =
    pathname === '/kolathur-constituency'
      ? { ta: "கொளத்தூர் தொகுதி ➜ தேர்தல் & MLA", en: "KOLATHUR ➜ CONSTITUENCY & MLA" }
      : pathname === '/know-kolathur'
      ? { ta: "கொளத்தூர் வழிகாட்டி ➜ பின்கோடு 600099", en: "KNOW KOLATHUR ➜ PINCODE 600099" }
      : stopDestinations[activeStopIndex] || stopDestinations[0];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-500 ease-out ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-full pointer-events-none'
      }`}
    >
      {/* 1. ROUTE BOARD HEADER (Bus Front Destination Board) */}
      <div className="w-full bg-teak-dark py-1.5 px-3 sm:px-6 border-b border-turmeric/50 flex items-center justify-between text-xs font-mono shadow-inner overflow-hidden">
        {/* Left: Route Number Box in Amber Dot-Matrix */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-turmeric text-teak font-black text-[11px] sm:text-xs tracking-wider shadow-sm">
            <Bus className="w-3.5 h-3.5 text-teak" />
            <span>{siteConfig.routeNumber}</span>
          </div>

          {/* Changing Destination Text with soft vertical crossfade */}
          <div className="h-5 overflow-hidden flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeStopIndex}-${lang}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="led-matrix font-bold tracking-wide truncate max-w-[270px] sm:max-w-md"
              >
                {lang === 'ta' ? currentDestination.ta : currentDestination.en}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Reserved Seat Sticker & Subtitle */}
        <div className="flex items-center gap-2 text-[10px] sm:text-xs shrink-0">
          <span className="hidden sm:inline px-2 py-0.5 rounded bg-terracotta/80 text-white font-bold text-[10px] tracking-widest border border-amber-300/30">
            {t(storyContent.header.reservedSeatSticker)}
          </span>
          <span className="text-turmeric/90 font-medium hidden md:inline">
            DEPOT: PERAMBUR
          </span>
          {siteConfig.enableOfficialTVKMark && (
            <span className="text-[9px] text-amber-400 bg-amber-950/60 px-1 py-0.5 rounded border border-amber-500/30">
              [OFFICIAL_TVK_MARK_IF_PERMITTED]
            </span>
          )}
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full transition-all duration-200 ${
          isScrolled
            ? 'bg-cream/95 dark:bg-teak/95 backdrop-blur-md shadow-md py-1.5 sm:py-2 border-b border-clay/30'
            : 'bg-cream/90 dark:bg-teak/90 backdrop-blur-sm py-2 sm:py-2.5 border-b border-clay/20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-5 flex items-center justify-between gap-2">
          {/* Logo */}
          <button
            onClick={() => jumpToStop(0)}
            className="flex items-center group text-left focus:outline-none focus:ring-2 focus:ring-turmeric rounded-lg p-0.5 shrink-0"
            aria-label="Return to Hero Stop 0"
          >
            <div className="relative h-7 w-32 sm:h-8 sm:w-36 lg:h-9 lg:w-40 transition-transform group-hover:scale-105">
              <Image
                src="/logo.svg"
                alt="MTC N. Thaniga Logo"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2 xl:gap-3.5 shrink" aria-label="Main navigation">
            {navItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleNavClick(item.stop)}
                className={`text-[11px] lg:text-xs xl:text-sm font-medium transition-colors hover:text-terracotta dark:hover:text-turmeric focus:outline-none focus:ring-1 focus:ring-turmeric px-1 lg:px-1.5 py-1 rounded whitespace-nowrap ${
                  !isSubpage &&
                  typeof item.stop === 'number' &&
                  activeStopIndex >= item.stop &&
                  activeStopIndex < item.stop + 2
                    ? 'text-terracotta dark:text-turmeric font-bold underline underline-offset-4 decoration-2 decoration-turmeric'
                    : 'text-teak dark:text-cream/90'
                }`}
              >
                {t(item.label)}
              </button>
            ))}
            <Link
              href="/kolathur-constituency"
              className={`text-[11px] lg:text-xs xl:text-sm font-semibold transition-colors px-1.5 lg:px-2 py-0.5 rounded whitespace-nowrap border ${
                pathname === '/kolathur-constituency'
                  ? 'bg-turmeric/20 border-turmeric text-terracotta dark:text-turmeric font-bold'
                  : 'text-teak/80 dark:text-cream/80 border-clay/30 hover:border-turmeric hover:text-terracotta'
              }`}
            >
              {lang === 'ta' ? 'தொகுதி' : 'Constituency'}
            </Link>
            <Link
              href="/know-kolathur"
              className={`text-[11px] lg:text-xs xl:text-sm font-semibold transition-colors px-1.5 lg:px-2 py-0.5 rounded whitespace-nowrap border ${
                pathname === '/know-kolathur'
                  ? 'bg-turmeric/20 border-turmeric text-terracotta dark:text-turmeric font-bold'
                  : 'text-teak/80 dark:text-cream/80 border-clay/30 hover:border-turmeric hover:text-terracotta'
              }`}
            >
              {lang === 'ta' ? 'வழிகாட்டி' : 'Guide'}
            </Link>
          </nav>

          {/* Action Buttons: Language toggle, theme toggle, mobile hamburger */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Language Switch Button */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-1 sm:py-1.5 rounded-full border border-terracotta/50 dark:border-turmeric/50 bg-white/80 dark:bg-teak-dark/80 text-xs font-bold text-terracotta dark:text-turmeric hover:bg-terracotta hover:text-white dark:hover:bg-turmeric dark:hover:text-teak transition-all focus:outline-none focus:ring-2 focus:ring-turmeric shadow-sm active:scale-95"
              aria-label={`Switch website language to ${lang === 'en' ? 'Tamil' : 'English'}`}
              title={`Switch website language to ${lang === 'en' ? 'Tamil' : 'English'}`}
            >
              <Languages className="w-3.5 h-3.5 text-turmeric shrink-0" />
              <span className="font-semibold text-xs tracking-wide">
                {lang === 'en' ? 'தமிழ்' : 'English'}
              </span>
            </button>

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-1.5 sm:p-2 rounded-full text-teak dark:text-cream/80 hover:bg-clay/20 transition-colors focus:outline-none focus:ring-2 focus:ring-turmeric"
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-turmeric" /> : <Moon className="w-4 h-4 text-teak" />}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-lg text-teak dark:text-cream hover:bg-clay/20 transition-colors focus:outline-none focus:ring-2 focus:ring-turmeric"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-cream dark:bg-teak border-b-2 border-clay/40 px-4 py-3.5 shadow-2xl space-y-3">
          {/* Mobile Language Switcher Row */}
          <div className="flex items-center justify-between pb-2 border-b border-clay/30">
            <span className="text-xs font-mono font-bold text-clay uppercase">
              {lang === 'en' ? 'Language / மொழி' : 'மொழி / Language'}:
            </span>
            <div className="flex items-center gap-1.5 bg-white/70 dark:bg-teak-dark/70 p-1 rounded-lg border border-clay/40">
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                  lang === 'en'
                    ? 'bg-terracotta text-white shadow-sm'
                    : 'text-teak dark:text-cream hover:text-turmeric'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLang('ta')}
                className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                  lang === 'ta'
                    ? 'bg-terracotta text-white shadow-sm'
                    : 'text-teak dark:text-cream hover:text-turmeric'
                }`}
              >
                தமிழ்
              </button>
            </div>
          </div>

          <nav className="flex flex-col gap-1">
            {navItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleNavClick(item.stop)}
                className="flex items-center justify-between text-left py-2.5 px-3 rounded-lg text-sm font-semibold text-teak dark:text-cream hover:bg-clay/20 active:bg-turmeric/20 transition-colors"
              >
                <span>{t(item.label)}</span>
                <Navigation className="w-4 h-4 text-turmeric" />
              </button>
            ))}
            <div className="border-t border-clay/20 my-1 pt-1">
              <Link
                href="/kolathur-constituency"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-left py-2.5 px-3 rounded-lg text-sm font-semibold text-terracotta dark:text-turmeric hover:bg-clay/20 transition-colors"
              >
                <span>{lang === 'ta' ? '🏛️ கொளத்தூர் தொகுதி (தேர்தல் & MLA)' : '🏛️ Kolathur Constituency (MLA & Result)'}</span>
                <Navigation className="w-4 h-4 text-turmeric" />
              </Link>
              <Link
                href="/know-kolathur"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-left py-2.5 px-3 rounded-lg text-sm font-semibold text-terracotta dark:text-turmeric hover:bg-clay/20 transition-colors"
              >
                <span>{lang === 'ta' ? '📍 கொளத்தூர் வழிகாட்டி (பின்கோடு & தகவல்கள்)' : '📍 Know Kolathur (Area Guide & Pincode)'}</span>
                <Navigation className="w-4 h-4 text-turmeric" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
