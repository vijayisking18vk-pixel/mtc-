'use client';

import React from 'react';

export function ChennaiSceneryStrip() {
  return (
    <div className="relative w-full h-12 sm:h-16 overflow-hidden pointer-events-none opacity-40 dark:opacity-25 select-none" aria-hidden="true">
      <div className="scenery-drift flex w-[200%] h-full">
        {/* Repeating Scenery Pattern 1 */}
        <svg viewBox="0 0 1000 64" fill="none" className="w-1/2 h-full object-cover shrink-0 text-clay dark:text-clay/60">
          {/* Ground Baseline */}
          <line x1="0" y1="62" x2="1000" y2="62" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" />
          
          {/* Coconut Tree 1 */}
          <path d="M70 62 Q75 35 72 15" stroke="currentColor" strokeWidth="2.5" fill="none" />
          <path d="M72 15 Q60 5 45 12 M72 15 Q75 2 85 8 M72 15 Q90 12 100 20 M72 15 Q60 20 52 28 M72 15 Q82 25 88 32" stroke="currentColor" strokeWidth="1.5" fill="none" />
          
          {/* Shop with Awning */}
          <rect x="140" y="36" width="55" height="26" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="135,36 200,36 195,43 140,43" fill="currentColor" opacity="0.7" />
          <rect x="155" y="46" width="22" height="16" fill="none" stroke="currentColor" strokeWidth="1.2" />
          
          {/* Street Light */}
          <line x1="240" y1="62" x2="240" y2="18" stroke="currentColor" strokeWidth="1.8" />
          <path d="M240 18 Q242 12 250 14" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <polygon points="248,14 256,15 254,18 246,17" fill="#F0A81C" opacity="0.8" />

          {/* MTC Bus Silhouette Outline */}
          <rect x="320" y="32" width="70" height="28" rx="4" fill="currentColor" opacity="0.4" stroke="currentColor" strokeWidth="1.5" />
          <rect x="324" y="36" width="14" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="1" />
          <rect x="342" y="36" width="12" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="1" />
          <rect x="358" y="36" width="12" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="1" />
          <rect x="374" y="36" width="12" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="335" cy="60" r="5" fill="currentColor" />
          <circle cx="375" cy="60" r="5" fill="currentColor" />

          {/* Flyover Pillar & Bridge */}
          <rect x="460" y="24" width="16" height="38" fill="currentColor" opacity="0.5" />
          <line x1="430" y1="24" x2="520" y2="24" stroke="currentColor" strokeWidth="4" />

          {/* Coconut Tree 2 */}
          <path d="M580 62 Q576 38 582 18" stroke="currentColor" strokeWidth="2.5" fill="none" />
          <path d="M582 18 Q570 8 555 14 M582 18 Q585 5 595 10 M582 18 Q600 15 610 24 M582 18 Q570 24 562 30" stroke="currentColor" strokeWidth="1.5" fill="none" />

          {/* Neighbourhood Houses & Small Board */}
          <polygon points="660,62 660,40 680,28 700,40 700,62" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1.5" />
          <rect x="730" y="38" width="40" height="24" fill="currentColor" opacity="0.25" stroke="currentColor" strokeWidth="1.2" />
          <line x1="820" y1="62" x2="820" y2="20" stroke="currentColor" strokeWidth="1.8" />
          <rect x="808" y="22" width="24" height="12" rx="1" fill="currentColor" opacity="0.6" />

          {/* Bus Shelter */}
          <line x1="900" y1="62" x2="900" y2="34" stroke="currentColor" strokeWidth="2" />
          <line x1="935" y1="62" x2="935" y2="34" stroke="currentColor" strokeWidth="2" />
          <line x1="890" y1="34" x2="945" y2="34" stroke="currentColor" strokeWidth="3" />
        </svg>

        {/* Repeating Scenery Pattern 2 (Identical for seamless infinite drift) */}
        <svg viewBox="0 0 1000 64" fill="none" className="w-1/2 h-full object-cover shrink-0 text-clay dark:text-clay/60">
          <line x1="0" y1="62" x2="1000" y2="62" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M70 62 Q75 35 72 15" stroke="currentColor" strokeWidth="2.5" fill="none" />
          <path d="M72 15 Q60 5 45 12 M72 15 Q75 2 85 8 M72 15 Q90 12 100 20 M72 15 Q60 20 52 28 M72 15 Q82 25 88 32" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <rect x="140" y="36" width="55" height="26" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="135,36 200,36 195,43 140,43" fill="currentColor" opacity="0.7" />
          <rect x="155" y="46" width="22" height="16" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <line x1="240" y1="62" x2="240" y2="18" stroke="currentColor" strokeWidth="1.8" />
          <path d="M240 18 Q242 12 250 14" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <polygon points="248,14 256,15 254,18 246,17" fill="#F0A81C" opacity="0.8" />
          <rect x="320" y="32" width="70" height="28" rx="4" fill="currentColor" opacity="0.4" stroke="currentColor" strokeWidth="1.5" />
          <rect x="324" y="36" width="14" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="1" />
          <rect x="342" y="36" width="12" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="1" />
          <rect x="358" y="36" width="12" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="1" />
          <rect x="374" y="36" width="12" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="335" cy="60" r="5" fill="currentColor" />
          <circle cx="375" cy="60" r="5" fill="currentColor" />
          <rect x="460" y="24" width="16" height="38" fill="currentColor" opacity="0.5" />
          <line x1="430" y1="24" x2="520" y2="24" stroke="currentColor" strokeWidth="4" />
          <path d="M580 62 Q576 38 582 18" stroke="currentColor" strokeWidth="2.5" fill="none" />
          <path d="M582 18 Q570 8 555 14 M582 18 Q585 5 595 10 M582 18 Q600 15 610 24 M582 18 Q570 24 562 30" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <polygon points="660,62 660,40 680,28 700,40 700,62" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1.5" />
          <rect x="730" y="38" width="40" height="24" fill="currentColor" opacity="0.25" stroke="currentColor" strokeWidth="1.2" />
          <line x1="820" y1="62" x2="820" y2="20" stroke="currentColor" strokeWidth="1.8" />
          <rect x="808" y="22" width="24" height="12" rx="1" fill="currentColor" opacity="0.6" />
          <line x1="900" y1="62" x2="900" y2="34" stroke="currentColor" strokeWidth="2" />
          <line x1="935" y1="62" x2="935" y2="34" stroke="currentColor" strokeWidth="2" />
          <line x1="890" y1="34" x2="945" y2="34" stroke="currentColor" strokeWidth="3" />
        </svg>
      </div>
    </div>
  );
}
