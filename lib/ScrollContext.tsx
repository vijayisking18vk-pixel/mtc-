'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  useSyncExternalStore,
} from 'react';
import { useRouter } from 'next/navigation';

interface ScrollContextType {
  progress: number; // 0 to 1
  activeStopIndex: number;
  totalStops: number;
  isReducedMotion: boolean;
  isWebGLSupported: boolean;
  jumpToStop: (stopIndexOrId: number | string) => void;
  lenisRef: React.MutableRefObject<null>;
}

const subscribeToReducedMotion = (callback: () => void) => {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
};

const getReducedMotionSnapshot = (): boolean => {
  try {
    return typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;
  } catch {
    return false;
  }
};

const getServerReducedMotionSnapshot = (): boolean => false;

const ScrollContext = createContext<ScrollContextType | undefined>(undefined);

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [progress, setProgress] = useState<number>(0);
  const [activeStopIndex, setActiveStopIndex] = useState<number>(0);
  const isReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );
  const isWebGLSupported = false;
  const lenisRef = useRef(null);
  const ticking = useRef(false);
  const lastProgress = useRef(0);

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

  // 100% Native hardware-accelerated smooth scrolling & Next.js SPA cross-route navigation
  const jumpToStop = useCallback(
    (stopIndexOrId: number | string) => {
      if (typeof window !== 'undefined' && window.location.pathname !== '/') {
        if (stopIndexOrId === 0 || stopIndexOrId === 'hero') {
          router.push('/');
        } else {
          const stopHashMap: Record<number, string> = {
            1: 'stop-1-egmore',
            2: 'stop-2-school',
            3: 'stop-3-craftsman',
            4: 'stop-4-mandram',
            5: 'stop-5-mtc-driver',
            6: 'stop-6-tvk-posts',
            7: 'stop-7-service',
            8: 'stop-8-cadres',
            9: 'stop-9-personal',
            10: 'gallery',
            11: 'contact',
          };
          const hash =
            typeof stopIndexOrId === 'number'
              ? `#${stopHashMap[stopIndexOrId] || 'hero'}`
              : `#${stopIndexOrId}`;
          router.push(`/${hash}`);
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
        targetEl =
          document.getElementById(stopIndexOrId) ||
          document.querySelector(`[data-stop-id="${stopIndexOrId}"]`);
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
    },
    [router]
  );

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
