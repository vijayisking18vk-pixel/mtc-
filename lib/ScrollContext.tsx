'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

interface ScrollContextType {
  progress: number; // 0 to 1
  activeStopIndex: number;
  totalStops: number;
  isReducedMotion: boolean;
  isWebGLSupported: boolean;
  jumpToStop: (stopIndexOrId: number | string) => void;
  lenisRef: React.MutableRefObject<null>;
}

const ScrollContext = createContext<ScrollContextType | undefined>(undefined);

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<number>(0);
  const [activeStopIndex, setActiveStopIndex] = useState<number>(0);
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(false);
  const [isWebGLSupported, setIsWebGLSupported] = useState<boolean>(false);
  const lenisRef = useRef(null);
  const ticking = useRef(false);
  const lastProgress = useRef(0);

  // Check prefers-reduced-motion safely
  useEffect(() => {
    try {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setIsReducedMotion(mediaQuery.matches);

      const handleChange = (e: MediaQueryListEvent) => {
        setIsReducedMotion(e.matches);
      };
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    } catch {
      setIsReducedMotion(false);
    }
  }, []);

  // Native IntersectionObserver for zero-reflow active stop detection
  useEffect(() => {
    const stopElements = document.querySelectorAll<HTMLElement>('[data-stop-index]');
    if (!stopElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.getAttribute('data-stop-index') || '0', 10);
            setActiveStopIndex(idx);
          }
        });
      },
      {
        root: null,
        rootMargin: '-20% 0px -50% 0px', // Center band of viewport
        threshold: 0.1,
      }
    );

    stopElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  // RAF-throttled scroll progress listener (no layout thrashing, updates only when changed meaningfully)
  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(() => {
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (docHeight > 0) {
            const current = Math.min(1, Math.max(0, window.scrollY / docHeight));
            // Only update state if difference is > 1% to avoid redundant React re-renders
            if (Math.abs(current - lastProgress.current) > 0.008 || current === 0 || current === 1) {
              lastProgress.current = current;
              setProgress(current);
            }
          }
          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 100% Native hardware-accelerated smooth scrolling
  const jumpToStop = useCallback((stopIndexOrId: number | string) => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      if (stopIndexOrId === 0 || stopIndexOrId === 'hero') {
        window.location.href = '/';
      } else {
        const hash = typeof stopIndexOrId === 'number' ? `#stop-${stopIndexOrId}` : `#${stopIndexOrId}`;
        window.location.href = `/${hash}`;
      }
      return;
    }

    if (stopIndexOrId === 0 || stopIndexOrId === 'hero') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
      return;
    }

    let targetEl: HTMLElement | null = null;
    if (typeof stopIndexOrId === 'number') {
      targetEl = document.querySelector(`[data-stop-index="${stopIndexOrId}"]`);
    } else {
      targetEl = document.getElementById(stopIndexOrId) || document.querySelector(`[data-stop-id="${stopIndexOrId}"]`);
    }

    if (targetEl) {
      const headerOffset = 75;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  }, []);

  return (
    <ScrollContext.Provider
      value={{
        progress,
        activeStopIndex,
        totalStops: 12,
        isReducedMotion,
        isWebGLSupported,
        jumpToStop,
        lenisRef,
      }}
    >
      {children}
    </ScrollContext.Provider>
  );
}

export function useScrollRoute() {
  const context = useContext(ScrollContext);
  if (!context) {
    throw new Error('useScrollRoute must be used within a ScrollProvider');
  }
  return context;
}
