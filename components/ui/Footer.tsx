'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import { useScrollRoute } from '@/lib/ScrollContext';
import { siteConfig } from '@/config/site';
import { Bus, ArrowUp, ExternalLink, Compass, Building2 } from 'lucide-react';

export function Footer() {
  const { lang, t } = useLanguage();
  const { jumpToStop } = useScrollRoute();

  return (
    <footer className="w-full bg-gradient-to-b from-[#500000] to-[#240000] text-cream/90 pt-10 sm:pt-12 pb-8 border-t-2 border-turmeric relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-clay/20 items-start">
          {/* Col 1: Logo & Route Identity */}
          <div className="md:col-span-4 space-y-3.5">
            <div className="relative h-10 w-44 sm:h-12 sm:w-52">
              <Image
                src="/logo.svg"
                alt="MTC N. Thaniga Logo"
                fill
                className="object-contain object-left"
              />
            </div>
            <p className="text-xs sm:text-sm text-clay/90 font-bodyTa leading-relaxed max-w-sm">
              {lang === 'ta'
                ? 'மக்களை விட்டு ஒருபோதும் பிரியாமல், மக்களோடு மக்களாக வளர்ந்த எளிய உழைப்பாளி.'
                : 'An ordinary working man who became a leader without ever leaving the people.'}
            </p>
            <div className="flex items-center gap-1.5 text-xs font-mono text-turmeric">
              <Bus className="w-3.5 h-3.5 text-turmeric shrink-0" />
              <span>{lang === 'ta' ? 'வழித்தடம்: மக்கள் சேவை ➜ கொளத்தூர்' : 'ROUTE: SERVICE ➜ KOLATHUR'}</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono pt-1">
              <span className="px-2 py-0.5 rounded bg-turmeric text-terracotta font-black text-[10px]">
                {lang === 'ta' ? 'மக்கள் சேவை' : "PEOPLE'S SERVICE"}
              </span>
              <span className="text-clay/90 font-medium">
                {lang === 'ta' ? 'பாதுகாப்பாய் பயணிப்போம்' : 'Let us travel safely'}
              </span>
            </div>
          </div>

          {/* Col 2: Navigation stops */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="font-mono text-xs uppercase tracking-widest text-turmeric font-bold">
              {lang === 'ta' ? 'முக்கிய நிறுத்தங்கள்' : 'KEY STOPS'}
            </h4>
            <ul className="space-y-1.5 text-xs text-cream/80">
              <li>
                <button
                  onClick={() => jumpToStop(0)}
                  className="hover:text-turmeric transition-colors text-left py-0.5"
                >
                  {lang === 'ta' ? '• முகப்பு (Hero Stop)' : '• Starting Point (Hero)'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => jumpToStop(1)}
                  className="hover:text-turmeric transition-colors text-left py-0.5"
                >
                  {lang === 'ta' ? '• 1983 எழும்பூர் தொடக்கம்' : '• 1983 Egmore Beginnings'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => jumpToStop(5)}
                  className="hover:text-turmeric transition-colors text-left py-0.5"
                >
                  {lang === 'ta' ? '• MTC பேருந்து ஓட்டுநர் காலம்' : '• MTC Driver Years'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => jumpToStop(7)}
                  className="hover:text-turmeric transition-colors text-left py-0.5"
                >
                  {lang === 'ta' ? '• மக்கள் நலப்பணிகள் & நிவாரணம்' : '• Welfare Schemes & Relief'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => jumpToStop('victory-path')}
                  className="hover:text-turmeric transition-colors text-left py-0.5"
                >
                  {lang === 'ta' ? '• தளபதியுடன் வெற்றிப் பயணம்' : '• The Victory Path with Thalapathy'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => jumpToStop(11)}
                  className="hover:text-turmeric transition-colors text-left py-0.5"
                >
                  {lang === 'ta' ? '• மக்கள் குறைதீர்ப்பு மையம்' : '• Public Grievance Hub'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Kolathur & Civic Dossiers */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="font-mono text-xs uppercase tracking-widest text-turmeric font-bold">
              {lang === 'ta' ? 'கொளத்தூர் தகவல்கள்' : 'KOLATHUR GUIDES'}
            </h4>
            <ul className="space-y-2 text-xs text-cream/80">
              <li>
                <Link
                  href="/kolathur-constituency"
                  className="hover:text-turmeric transition-colors flex items-start gap-1.5 py-0.5"
                >
                  <Building2 className="w-3.5 h-3.5 text-turmeric shrink-0 mt-0.5" />
                  <span>
                    {lang === 'ta'
                      ? 'கொளத்தூர் தொகுதி: எம்.எல்.ஏ & 2026 தேர்தல்'
                      : 'Kolathur Constituency: MLA & 2026 Result'}
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/know-kolathur"
                  className="hover:text-turmeric transition-colors flex items-start gap-1.5 py-0.5"
                >
                  <Compass className="w-3.5 h-3.5 text-turmeric shrink-0 mt-0.5" />
                  <span>
                    {lang === 'ta'
                      ? 'கொளத்தூர் வழிகாட்டி: பின்கோடு, மீன் சந்தை, RTO'
                      : 'Know Kolathur: Pincode, Fish Market & RTO'}
                  </span>
                </Link>
              </li>
              <li className="pt-1">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-terracotta dark:text-turmeric hover:underline"
                >
                  <span>{lang === 'ta' ? 'பொதுமக்கள் புகார் பெட்டி ➜' : 'Grievance Desk ➜'}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Back to top & Official mark slot */}
          <div className="md:col-span-2 space-y-3.5 md:text-right flex flex-col md:items-end justify-between">
            {siteConfig.enableOfficialTVKMark && (
              <div className="p-2 rounded bg-black/40 border border-turmeric/30 inline-block">
                <div className="h-10 w-24 relative">
                  <Image src={siteConfig.officialTVKMarkPath} alt="Official Mark" fill className="object-contain" />
                </div>
              </div>
            )}

            <button
              onClick={() => jumpToStop(0)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-turmeric text-terracotta font-black text-xs hover:bg-turmeric-light transition-colors focus:outline-none focus:ring-2 focus:ring-turmeric w-fit active:scale-95 shadow-md"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>{lang === 'ta' ? 'மேலே செல்க' : 'Back to Top'}</span>
            </button>
          </div>
        </div>

        {/* Legal & Attribution Lines */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-4 text-[10px] sm:text-xs font-mono text-clay/80">
          <div>
            <p>{t(siteConfig.publishedBy)}</p>
          </div>
          <div>
            <p>{siteConfig.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
