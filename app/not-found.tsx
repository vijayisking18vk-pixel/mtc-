'use client';

import React from 'react';
import Link from 'next/link';
import { Bus, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">
      {/* 404 Route Board */}
      <div className="w-full max-w-lg rounded-2xl border-2 border-turmeric bg-stone-950 p-8 shadow-2xl">
        <div className="flex items-center justify-between border-b border-turmeric/30 pb-3 text-xs font-mono text-turmeric/80">
          <span className="flex items-center gap-1.5">
            <Bus className="w-4 h-4 text-turmeric" />
            ROUTE ERROR 404
          </span>
          <span>TERMINUS</span>
        </div>

        <div className="my-6">
          <div className="led-matrix text-5xl sm:text-6xl font-bold text-turmeric font-mono mb-3">
            404
          </div>
          <h2 className="font-displayTa text-2xl sm:text-3xl font-bold text-cream mb-2">
            இந்த வழித்தடம் இல்லை
          </h2>
          <p className="text-xs sm:text-sm font-mono text-clay">
            ROUTE NOT FOUND
          </p>
        </div>

        <p className="text-sm text-cream/80 leading-relaxed font-bodyTa mb-6">
          நீங்கள் தேடும் பேருந்து நிறுத்தம் அல்லது பக்கம் இந்த வழித்தடத்தில் அமையவில்லை.
          மீண்டும் தொடக்கப் புள்ளிக்குத் திரும்பி உங்கள் பயணத்தைத் தொடரலாம்.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-turmeric text-teak font-bold text-sm shadow hover:bg-terracotta hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-turmeric"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>தொடக்கப் புள்ளிக்குத் திரும்புக / Back to Route</span>
        </Link>
      </div>
    </div>
  );
}
