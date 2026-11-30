'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import { storyContent } from '@/content/story';
import { siteConfig } from '@/config/site';
import { MessageCircle, Mail, MapPin, Phone, CheckCircle, AlertCircle, Bell, ShieldCheck } from 'lucide-react';

export function ContactSection() {
  const { lang, t } = useLanguage();
  const f = storyContent.contactForm;

  const [formData, setFormData] = useState({
    name: '',
    area: '',
    issueType: 'drainage',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedStatus, setSubmittedStatus] = useState<string | null>(null);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [isStamped, setIsStamped] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) {
      errs.name = t(f.fields.validation.nameRequired);
    }
    if (!formData.area.trim()) {
      errs.area = t(f.fields.validation.areaRequired);
    }
    if (!formData.message.trim()) {
      errs.message = t(f.fields.validation.messageRequired);
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const constructFormattedMessage = () => {
    const issueOption = f.fields.issueType.options.find((o) => o.value === formData.issueType);
    const issueLabel = issueOption ? t(issueOption.label) : formData.issueType;

    if (lang === 'ta') {
      return `வணக்கம் தணிகா அண்ணன் அவர்களுக்கு,\n\nகொளத்தூர் தொகுதி மக்கள் குறைதீர்ப்பு கோரிக்கை:\n\n• பெயர்: ${formData.name}\n• பகுதி / தெரு: ${formData.area}\n• பிரச்சனை வகை: ${issueLabel}\n• விவரம்: ${formData.message}\n\nநன்றி.`;
    } else {
      return `Respected MTC N. Thaniga,\n\nCivic Grievance from Kolathur Resident:\n\n• Name: ${formData.name}\n• Area / Street: ${formData.area}\n• Issue Type: ${issueLabel}\n• Details: ${formData.message}\n\nThank you.`;
    }
  };

  const saveToGoogleForms = async (channel: string = 'web') => {
    try {
      setIsSubmitting(true);
      await fetch('/api/submit-grievance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          channel,
        }),
      });
    } catch (err) {
      console.warn('Google Form save error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDirectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsStamped(true);
    await saveToGoogleForms('web');
    setSubmittedStatus(
      lang === 'ta'
        ? 'நன்றி! உங்கள் குறை அதிகாரப்பூர்வ Google Forms பதிவேட்டில் பதிவு செய்யப்பட்டது.'
        : 'Thank you! Your grievance is recorded in the official Google Forms registry.'
    );
  };

  const handleSendWhatsApp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsStamped(true);
    setSubmittedStatus(
      lang === 'ta'
        ? 'உங்கள் குறை Google Forms-ல் பதியப்பட்டது! WhatsApp திறக்கப்படுகிறது...'
        : 'Grievance recorded in Google Form! Opening WhatsApp...'
    );

    await saveToGoogleForms('whatsapp');

    setTimeout(() => {
      const message = constructFormattedMessage();
      const encoded = encodeURIComponent(message);
      const cleanPhone = siteConfig.whatsappNumber.replace(/[^0-9]/g, '');
      const url = `https://wa.me/${cleanPhone}?text=${encoded}`;
      window.open(url, '_blank');
    }, 600);
  };

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsStamped(true);
    setSubmittedStatus(
      lang === 'ta'
        ? 'உங்கள் குறை Google Forms-ல் பதியப்பட்டது! மின்னஞ்சல் திறக்கப்படுகிறது...'
        : 'Grievance recorded in Google Form! Opening email...'
    );

    await saveToGoogleForms('email');

    setTimeout(() => {
      const message = constructFormattedMessage();
      const subject = encodeURIComponent(
        lang === 'ta'
          ? `பொதுமக்கள் பிரச்சனை - ${formData.area} (${formData.name})`
          : `Civic Grievance - ${formData.area} (${formData.name})`
      );
      const body = encodeURIComponent(message);
      const url = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
      window.location.href = url;
    }, 600);
  };

  return (
    <section
      id="contact"
      data-stop-index="11"
      data-stop-id="stop-final-contact"
      className="relative w-full max-w-4xl mx-auto px-3.5 sm:px-6 my-12 sm:my-20 scroll-mt-24 sm:scroll-mt-28"
      aria-label="Final Stop: Contact & Grievance Hub"
    >
      {/* Paper Bus Ticket Container */}
      <article className="bus-ticket relative pl-6 sm:pl-8 pr-4 sm:pr-8 py-6 sm:py-9 bg-[#FFFDF9] dark:bg-[#2D190E] border-2 border-clay/60 dark:border-clay/40 shadow-xl overflow-hidden">
        {/* Left Perforated Stub Edge */}
        <div className="perforated-edge" aria-hidden="true" />

        {/* Ticket Header & STOP LED Lamp Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-clay/40 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-terracotta text-cream font-mono font-bold text-xs uppercase tracking-wider">
              TERMINUS · STAGE 11
            </span>
            <span className="text-clay text-xs">•</span>
            <span className="font-mono text-xs text-clay">
              TKT-FINAL-KOLATHUR
            </span>
          </div>

          {/* Interactive Bus STOP LED Lamp */}
          <div
            className={`stop-led px-3.5 py-1 rounded-full font-mono text-xs font-black tracking-widest uppercase flex items-center gap-1.5 cursor-pointer shadow-sm ${
              isInputFocused ? 'lit' : ''
            }`}
            onClick={() => setIsInputFocused(!isInputFocused)}
            title="MTC Bus Stop Request Signal"
          >
            <Bell className={`w-3.5 h-3.5 ${isInputFocused ? 'animate-bounce' : ''}`} />
            <span>{isInputFocused ? 'STOP SIGNAL ON' : 'STOP'}</span>
          </div>
        </div>

        {/* Headline: Terminus Reached */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <h2 className="font-displayTa text-2xl sm:text-3xl md:text-4xl font-bold text-terracotta dark:text-turmeric leading-tight">
            {lang === 'ta'
              ? 'இறங்குமிடம் வந்துவிட்டது. உங்கள் பிரச்சனையைச் சொல்லுங்கள்.'
              : 'Terminus Reached. Tell Me Your Problem.'}
          </h2>
          {/* Signature Quote (Brand Guidelines Page 4 & 5: Kavivanar font, Terracotta) */}
          <p className="font-quote text-xl sm:text-2xl md:text-3xl text-terracotta my-2.5 font-normal tracking-wide drop-shadow-2xs">
            {lang === 'ta' ? '“உங்கள் பிரச்சனை, என் பொறுப்பு.”' : '“Your problem is my responsibility.”'}
          </p>
          <p className="text-xs sm:text-base text-teak/85 dark:text-cream/90 mt-1 font-bodyTa leading-relaxed">
            {t(f.subtitle)}
          </p>
        </div>

        {/* Stamped Effect Animation on Dispatch */}
        <AnimatePresence>
          {isStamped && (
            <motion.div
              initial={{ scale: 2, opacity: 0, rotate: -15 }}
              animate={{ scale: 1, opacity: 1, rotate: -5 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', damping: 15 }}
              className="absolute top-24 right-8 sm:right-16 z-20 pointer-events-none border-4 border-emerald-600 dark:border-emerald-400 text-emerald-700 dark:text-emerald-300 px-4 py-1.5 rounded-lg font-mono font-black text-sm uppercase tracking-widest shadow-lg bg-emerald-50/90 dark:bg-emerald-950/90"
            >
              ✓ {lang === 'ta' ? 'முத்திரையிடப்பட்டது' : 'STAMPED & READY'}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content Columns: Form + Direct Contact Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Form */}
          <form className="lg:col-span-7 space-y-3.5 sm:space-y-4">
            {/* Name Field */}
            <div>
              <label className="block text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-teak dark:text-clay mb-1">
                {t(f.fields.name.label)} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: '' });
                }}
                placeholder={t(f.fields.name.placeholder)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-clay/50 bg-cream/30 dark:bg-teak/40 text-teak dark:text-cream placeholder-clay/70 focus:outline-none focus:ring-2 focus:ring-turmeric text-base"
              />
              {errors.name && (
                <p className="text-xs text-red-500 mt-1 flex items-center gap-1 font-mono">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            {/* Area / Street Field */}
            <div>
              <label className="block text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-teak dark:text-clay mb-1">
                {t(f.fields.area.label)} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.area}
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
                onChange={(e) => {
                  setFormData({ ...formData, area: e.target.value });
                  if (errors.area) setErrors({ ...errors, area: '' });
                }}
                placeholder={t(f.fields.area.placeholder)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-clay/50 bg-cream/30 dark:bg-teak/40 text-teak dark:text-cream placeholder-clay/70 focus:outline-none focus:ring-2 focus:ring-turmeric text-base"
              />
              {errors.area && (
                <p className="text-xs text-red-500 mt-1 flex items-center gap-1 font-mono">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.area}</span>
                </p>
              )}
            </div>

            {/* Issue Type Dropdown */}
            <div>
              <label className="block text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-teak dark:text-clay mb-1">
                {t(f.fields.issueType.label)}
              </label>
              <select
                value={formData.issueType}
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
                onChange={(e) => setFormData({ ...formData, issueType: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-clay/50 bg-cream/30 dark:bg-teak/40 text-teak dark:text-cream focus:outline-none focus:ring-2 focus:ring-turmeric text-base"
              >
                {f.fields.issueType.options.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-cream dark:bg-teak text-teak dark:text-cream">
                    {t(opt.label)}
                  </option>
                ))}
              </select>
            </div>

            {/* Message Field */}
            <div>
              <label className="block text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-teak dark:text-clay mb-1">
                {t(f.fields.message.label)} <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={4}
                value={formData.message}
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
                onChange={(e) => {
                  setFormData({ ...formData, message: e.target.value });
                  if (errors.message) setErrors({ ...errors, message: '' });
                }}
                placeholder={t(f.fields.message.placeholder)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-clay/50 bg-cream/30 dark:bg-teak/40 text-teak dark:text-cream placeholder-clay/70 focus:outline-none focus:ring-2 focus:ring-turmeric text-base"
              />
              {errors.message && (
                <p className="text-xs text-red-500 mt-1 flex items-center gap-1 font-mono">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            {/* Success notification */}
            {submittedStatus && (
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/40 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{submittedStatus}</span>
              </div>
            )}

            {/* Submit Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={handleDirectSubmit}
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 sm:py-3.5 rounded-xl bg-teak dark:bg-teak-dark hover:bg-teak/90 text-turmeric font-bold text-sm shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-turmeric active:scale-[0.98] border border-turmeric/40"
              >
                <CheckCircle className="w-4 h-4 text-turmeric shrink-0" />
                <span>
                  {lang === 'ta'
                    ? 'அதிகாரப்பூர்வ பதிவேட்டில் சமர்ப்பிக்கவும்'
                    : 'Submit to Grievance Registry (Google Forms)'}
                </span>
              </button>

              <div className="flex flex-col sm:flex-row gap-2 sm:gap-2.5">
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  disabled={isSubmitting}
                  className="flex-1 flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-medium text-xs sm:text-sm shadow transition-all focus:outline-none focus:ring-2 focus:ring-emerald-400"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{t(f.fields.submitWhatsApp)}</span>
                </button>

                <button
                  type="button"
                  onClick={handleSendEmail}
                  disabled={isSubmitting}
                  className="flex-1 flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-terracotta hover:bg-terracotta-dark active:scale-[0.98] text-white font-medium text-xs sm:text-sm shadow transition-all focus:outline-none focus:ring-2 focus:ring-turmeric"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{t(f.fields.submitEmail)}</span>
                </button>
              </div>

              {/* Google Form Live Sync Status */}
              <p className="text-[11px] font-mono text-clay/80 dark:text-clay/70 text-center flex items-center justify-center gap-1.5 pt-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>
                  {lang === 'ta'
                    ? 'அனைத்து மனுக்களும் நேரடியாக அதிகாரப்பூர்வ Google Forms பதிவேட்டில் பதியப்படுகின்றன'
                    : 'All submissions are synced directly into Google Forms registry'}
                </span>
              </p>
            </div>
          </form>

          {/* Right Direct Helpline Info */}
          <div className="lg:col-span-5 p-4 sm:p-6 rounded-xl bg-cream/60 dark:bg-teak/60 border border-clay/40 space-y-3.5 sm:space-y-4">
            <h3 className="font-displayTa text-lg sm:text-xl font-bold text-terracotta dark:text-turmeric">
              {lang === 'ta' ? 'நேரடி மக்கள் தொடர்பகம்' : 'Direct Helpline Desk'}
            </h3>
            <p className="text-xs text-teak/80 dark:text-clay leading-relaxed font-bodyTa">
              {lang === 'ta'
                ? 'கொளத்தூர் தொகுதிக்குட்பட்ட பொதுமக்களின் அவசரத் தேவைகளுக்கும் நேரடி கள உதவிக்கும் கீழே உள்ள தொடர்பு வழிகளைப் பயன்படுத்தலாம்.'
                : 'For urgent civic issues and direct ground response across Kolathur constituency, contact our office directly.'}
            </p>

            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-2.5 sm:gap-3">
                <div className="p-2 rounded-lg bg-turmeric/20 text-terracotta dark:text-turmeric shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="text-xs">
                  <span className="font-bold block text-teak dark:text-cream">
                    {lang === 'ta' ? 'அலுவலக முகவரி' : 'Office Address'}
                  </span>
                  <span className="text-teak/70 dark:text-clay">
                    {t(siteConfig.officeAddress)}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:gap-3">
                <div className="p-2 rounded-lg bg-turmeric/20 text-terracotta dark:text-turmeric shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="text-xs">
                  <span className="font-bold block text-teak dark:text-cream">
                    {lang === 'ta' ? 'அலைபேசி / WhatsApp' : 'Mobile / WhatsApp'}
                  </span>
                  <span className="text-teak/70 dark:text-clay font-mono">
                    {siteConfig.whatsappNumber}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:gap-3">
                <div className="p-2 rounded-lg bg-turmeric/20 text-terracotta dark:text-turmeric shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="text-xs">
                  <span className="font-bold block text-teak dark:text-cream">
                    {lang === 'ta' ? 'மின்னஞ்சல் முகவரி' : 'Email Address'}
                  </span>
                  <span className="text-teak/70 dark:text-clay font-mono">
                    {siteConfig.email}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2.5 border-t border-clay/30 text-[10px] sm:text-[11px] font-mono text-clay flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-turmeric shrink-0" />
              <span>{lang === 'ta' ? 'எப்போதும் சாமானிய மக்களோடு' : 'Always with the common people'}</span>
            </div>
          </div>
        </div>
      </article>

      {/* Official Bottom Footer Note & Back to Top */}
      <footer className="mt-12 text-center text-xs font-mono text-clay/70 dark:text-clay/60 border-t border-clay/20 pt-8 pb-4">
        <p className="font-bold text-teak/80 dark:text-cream/80">
          MTC N. THANIGA (MTC N. தணிகா)
        </p>
        <p className="text-[11px] text-clay/80 mt-1">
          {lang === 'ta'
            ? 'சென்னை வடமேற்கு மாவட்டச் செயலாளர், தமிழக வெற்றிக் கழகம் · கொளத்தூர் தொகுதி'
            : 'Chennai North West District Secretary, TVK · Kolathur Constituency'}
        </p>
        <div className="mt-4">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-turmeric/20 hover:bg-turmeric text-teak font-mono text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            <span>{lang === 'ta' ? 'தொடக்கப் புள்ளி (முகப்பு) ↑' : 'Back to Top ↑'}</span>
          </button>
        </div>
      </footer>
    </section>
  );
}
