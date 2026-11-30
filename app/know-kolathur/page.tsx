import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { 
  Compass, 
  MapPin, 
  Fish, 
  Building2, 
  PhoneCall, 
  GraduationCap, 
  Landmark, 
  HeartPulse, 
  HelpCircle, 
  ArrowRight, 
  Calendar,
  AlertCircle
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Know Kolathur: Pincode, Police, Fish Market and More',
  description:
    'A local guide to Kolathur, Chennai: pincode 600099, ornamental fish market, hospital, schools, police, RTO and more, with sources.',
  keywords: [
    'kolathur',
    'kolathur chennai',
    'kolathur pincode',
    'kolathur chennai pincode',
    'kolathur police station',
    'kolathur fish market',
    'ornamental fish Kolathur',
    'Kolathur RTO TN 05',
    'MTC N. Thaniga',
  ],
  alternates: {
    canonical: `${siteConfig.domain}/know-kolathur`,
  },
  openGraph: {
    title: 'Know Kolathur: Pincode, Police, Fish Market and More',
    description:
      'A local guide to Kolathur, Chennai: pincode 600099, ornamental fish market, hospital, schools, police, RTO and more, with sources.',
    url: `${siteConfig.domain}/know-kolathur`,
    type: 'article',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Know Kolathur: Chennai Local Civic and Area Guide',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Know Kolathur: Pincode, Police, Fish Market and More',
    description:
      'A local guide to Kolathur, Chennai: pincode 600099, ornamental fish market, hospital, schools, police, RTO and more, with sources.',
    images: ['/og-image.jpg'],
  },
};

export default function KnowKolathurPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is the pincode of Kolathur, Chennai?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The pincode of Kolathur, Chennai is 600099. The Kolathur sub post office delivers mail in this area.',
        },
      },
      {
        '@type': 'Question',
        name: 'Where is Kolathur located?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Kolathur is a neighbourhood in north-west Chennai, in the Chennai district of Tamil Nadu. Nearby areas include Villivakkam, Perambur, Madhavaram, Retteri and Ayanavaram.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which zone and ward is Kolathur in?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Kolathur is in Ward 64 of the Greater Chennai Corporation, within Zone VI, the Thiru. Vi. Ka. Nagar zone.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the population of Kolathur?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'As per the 2011 Census, Kolathur had a population of 1,10,474.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the Kolathur fish market known for?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The Kolathur fish market is known for ornamental (aquarium) fish, not edible fish. It is often described as the second-largest ornamental fish hub in India.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which RTO office covers Kolathur?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The Regional Transport Office for Chennai (North), registration code TN 05, is at No. 9, Inner Ring Road, Sastri Nagar, Kolathur, Chennai 600099.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is there a government hospital in Kolathur?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. The Government Periyar Hospital at Periyar Nagar is the main public hospital in the area. A new super speciality block there was inaugurated in February 2025.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is Kolathur the same as S. Kolathur?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. S. Kolathur, also known as Sunnambu Kolathur, is in the Kovilambakkam area of southern Chennai and has no connection with Kolathur in north-west Chennai.',
        },
      },
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteConfig.domain,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Know Kolathur',
        item: `${siteConfig.domain}/know-kolathur`,
      },
    ],
  };

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'MTC N. Thaniga',
    alternateName: 'MTC N. தணிகா',
    jobTitle: 'Chennai North West District Secretary, TVK',
    affiliation: {
      '@type': 'Organization',
      name: 'Tamilaga Vettri Kazhagam (TVK)',
    },
    workLocation: {
      '@type': 'Place',
      name: 'Kolathur, Chennai, Tamil Nadu, India',
    },
    url: siteConfig.domain,
  };

  return (
    <article className="w-full min-h-screen pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6 max-w-4xl mx-auto">
      {/* Structured Data Script Tags */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6 text-xs font-mono text-clay/80 flex items-center gap-2">
        <Link href="/" className="hover:text-terracotta hover:underline">
          Home
        </Link>
        <span>/</span>
        <span className="text-teak dark:text-cream font-semibold">Know Kolathur</span>
      </nav>

      {/* Verification Notice Banner */}
      <div className="mb-8 p-3.5 sm:p-4 rounded-xl bg-turmeric/15 border border-turmeric/40 flex items-start gap-3 text-xs font-mono text-teak dark:text-cream">
        <Calendar className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block text-terracotta uppercase tracking-wider">
            Public Area Guide · Last Checked: 30 November 2026
          </span>
          <p className="text-teak/80 dark:text-cream/80 font-sans mt-0.5">
            All facts below come from public records, civic directories, and verified local reports. Designed as a neutral public-information resource for Kolathur residents and visitors.
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-[#FFFDF9] dark:bg-[#2D190E] border border-clay/40 rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-sm space-y-8 sm:space-y-10">
        
        {/* Header / H1 */}
        <header className="border-b border-clay/20 pb-6 sm:pb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-turmeric/20 text-terracotta dark:text-turmeric text-xs font-bold font-mono mb-3">
            <Compass className="w-3.5 h-3.5 text-turmeric" />
            LOCAL CIVIC DIRECTORY
          </span>
          <h1 className="font-displayTa text-3xl sm:text-4xl lg:text-5xl font-bold text-teak dark:text-cream leading-tight">
            Know Kolathur: A Local Guide to Kolathur, Chennai
          </h1>
          <p className="text-base sm:text-lg text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed mt-4">
            Kolathur is a large residential neighbourhood in north-west Chennai. People know it for its ornamental fish trade, its government hospital at Periyar Nagar, and as one of the city&apos;s assembly constituencies. This guide pulls together the practical facts: where Kolathur is, its pincode, the services around it, and what to know before you visit.
          </p>
        </header>

        {/* Section 1: Kolathur at a glance */}
        <section aria-labelledby="kolathur-at-a-glance" className="space-y-4">
          <h2 id="kolathur-at-a-glance" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream flex items-center gap-2">
            <MapPin className="w-5 h-5 text-terracotta shrink-0" />
            Kolathur at a glance
          </h2>

          <div className="overflow-x-auto rounded-xl border border-clay/40 bg-cream/30 dark:bg-teak/40">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-bodyTa">
              <thead>
                <tr className="bg-clay/15 dark:bg-clay/20 text-teak dark:text-cream font-mono font-bold uppercase text-[11px] sm:text-xs tracking-wider border-b border-clay/30">
                  <th className="py-3 px-4 w-1/3">Detail</th>
                  <th className="py-3 px-4">Information</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-clay/20">
                <tr>
                  <td className="py-2.5 px-4 font-semibold text-teak dark:text-cream">City and district</td>
                  <td className="py-2.5 px-4 text-teak/85 dark:text-cream/85">Chennai, Tamil Nadu</td>
                </tr>
                <tr className="bg-turmeric/5">
                  <td className="py-2.5 px-4 font-semibold text-teak dark:text-cream">Location</td>
                  <td className="py-2.5 px-4 text-teak/85 dark:text-cream/85">North-west Chennai (about 13.12°N, 80.21°E)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-semibold text-teak dark:text-cream">Population (Census 2011)</td>
                  <td className="py-2.5 px-4 font-mono">1,10,474</td>
                </tr>
                <tr className="bg-turmeric/5">
                  <td className="py-2.5 px-4 font-semibold text-teak dark:text-cream">Pincode</td>
                  <td className="py-2.5 px-4 font-mono font-bold text-terracotta dark:text-turmeric">600099</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-semibold text-teak dark:text-cream">Civic body</td>
                  <td className="py-2.5 px-4 text-teak/85 dark:text-cream/85">Greater Chennai Corporation</td>
                </tr>
                <tr className="bg-turmeric/5">
                  <td className="py-2.5 px-4 font-semibold text-teak dark:text-cream">Corporation zone and ward</td>
                  <td className="py-2.5 px-4 text-teak/85 dark:text-cream/85">Zone VI (Thiru. Vi. Ka. Nagar zone), Ward 64</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-semibold text-teak dark:text-cream">Lok Sabha constituency</td>
                  <td className="py-2.5 px-4 text-teak/85 dark:text-cream/85">Chennai North</td>
                </tr>
                <tr className="bg-turmeric/5">
                  <td className="py-2.5 px-4 font-semibold text-teak dark:text-cream">Vehicle registration</td>
                  <td className="py-2.5 px-4 font-mono font-semibold">TN 05 (Chennai North)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-semibold text-teak dark:text-cream">Nearby areas</td>
                  <td className="py-2.5 px-4 text-teak/85 dark:text-cream/85">Villivakkam, Perambur, Madhavaram, Retteri, Ayanavaram, Surapet, Korattur, Peravallur</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 2: Kolathur pincode and post office */}
        <section aria-labelledby="kolathur-pincode" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="kolathur-pincode" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream">
            Kolathur pincode and post office
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            The pincode for Kolathur, Chennai is <strong>600099</strong>. The Kolathur sub post office is a delivery office and falls under the Tambaram postal division of the Tamil Nadu circle. A second office, Lakshmipuram branch office, uses the same pincode but does not deliver mail. Pincodes cover wider areas than a single street, so use your full address and landmark on forms and parcels.
          </p>
          <div className="p-3.5 rounded-xl bg-clay/10 border-l-4 border-clay text-xs sm:text-sm text-teak/80 dark:text-cream/80 font-bodyTa">
            <strong>Address Note:</strong> If your address is in Periyar Nagar, check your slip carefully: that area is listed with the pincode 600082 in some references, not 600099. Check your exact street with India Post&apos;s official pincode search tool.
          </div>
        </section>

        {/* Section 3: Kolathur police station and emergency numbers */}
        <section aria-labelledby="kolathur-police" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="kolathur-police" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream flex items-center gap-2">
            <PhoneCall className="w-5 h-5 text-terracotta shrink-0" />
            Kolathur police station and emergency numbers
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            Kolathur is policed by the Greater Chennai Police, which has a dedicated Kolathur police district. For the current address and phone number of the Kolathur police station, check the Greater Chennai Police website or call the city control room. In an emergency, dial <strong>112</strong> (the national emergency number) or <strong>100</strong> (police).
          </p>
          <div className="p-3.5 rounded-xl bg-turmeric/10 border border-turmeric/30 text-xs sm:text-sm text-teak/85 dark:text-cream/85 font-mono">
            <strong>Emergency Helplines:</strong> Police: 100 / 112 | Fire & Rescue: 101 | Ambulance / Medical: 108 | Women Helpline: 1091 | Child Helpline: 1098.
          </div>
        </section>

        {/* Section 4: Kolathur fish market: ornamental fish capital */}
        <section aria-labelledby="fish-market" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="fish-market" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream flex items-center gap-2">
            <Fish className="w-5 h-5 text-terracotta shrink-0" />
            Kolathur fish market: ornamental fish capital
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            When people say &ldquo;Kolathur fish market&rdquo;, they usually mean the ornamental (aquarium) fish trade, not edible fish. Kolathur is often described as the second-largest ornamental fish hub in India. A long-standing market runs around West Mada Street and nearby lanes, where traders sell fish, aquatic plants, tanks and accessories. Reports put the trade at around 500 families and the sale at over 10 lakh ornamental fish a day.
          </p>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            The government built a new Ornamental Fish Trade Centre, a two-floor complex with 188 shops near the Padi flyover. It was inaugurated in October 2025. Reports in 2026 said that only a few of its shops were operating, because many traders prefer the open market on West Mada Street. If you plan to visit, check which market has the shops you need.
          </p>
        </section>

        {/* Section 5: Health care in Kolathur */}
        <section aria-labelledby="health-care" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="health-care" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-terracotta shrink-0" />
            Health care in Kolathur
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            The main public hospital is the Government Periyar Hospital at Periyar Nagar, which locals also call the Periyar Nagar Government Hospital. A new super speciality block there was inaugurated in February 2025. Reports have also raised maintenance complaints about some facilities in the new block, so call ahead for the department you need. Private clinics, eye hospitals and nursing homes are also available around Periyar Nagar and Kolathur.
          </p>
        </section>

        {/* Section 6: Schools and colleges */}
        <section aria-labelledby="schools-colleges" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="schools-colleges" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-terracotta shrink-0" />
            Schools and colleges
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            Schools in and around Kolathur include Everwin Vidhyashram, Everwin Matriculation Higher Secondary School, Don Bosco Higher Secondary School, a Government Higher Secondary School, Smt. Durgadevi Choudary Vivekananda Vidyalaya and Godson Public School.
          </p>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            Colleges include Arulmigu Kapaleeswarar Arts and Science College, Soka Ikeda College of Arts and Science for Women and Annai Violet Arts and Science College. The state&apos;s chief minister inaugurated the Kapaleeswarar arts college at Kolathur in November 2021.
          </p>
        </section>

        {/* Section 7: Temples */}
        <section aria-labelledby="temples" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="temples" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream flex items-center gap-2">
            <Landmark className="w-5 h-5 text-terracotta shrink-0" />
            Temples
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            The Tamil Nadu HR and CE Department lists Arulmigu Somanatha Swamy Temple and Arulmigu Lakshmi Narayana Perumal Temple in Kolathur.
          </p>
        </section>

        {/* Section 8: Government offices and services */}
        <section aria-labelledby="govt-offices" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="govt-offices" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream flex items-center gap-2">
            <Building2 className="w-5 h-5 text-terracotta shrink-0" />
            Government offices and services
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            The Regional Transport Office for Chennai (North), registration code TN 05, is at No. 9, Inner Ring Road, Sastri Nagar, Kolathur, Chennai 600099. Check the Transport Department website for current timings and services before you go.
          </p>
        </section>

        {/* Section 9: Kolathur and the assembly constituency */}
        <section aria-labelledby="constituency-link" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="constituency-link" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream">
            Kolathur and the assembly constituency
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            Kolathur is also the name of an assembly constituency in Chennai, one of six that make up the Chennai North Lok Sabha seat. For the 2026 result, the late MLA V.S. Babu and the by-election status, read our in-depth dossier:
          </p>
          <div className="pt-1">
            <Link
              href="/kolathur-constituency"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-turmeric/15 border border-turmeric/40 font-mono text-xs font-bold text-terracotta dark:text-turmeric hover:bg-turmeric/25 transition-all"
            >
              <span>Read Kolathur Constituency Guide: 2026 Result, MLA & Next Candidate</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* Section 10: Are you looking for a different Kolathur? */}
        <section aria-labelledby="different-kolathur" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="different-kolathur" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream">
            Are you looking for a different Kolathur?
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            There are several places called Kolathur in Tamil Nadu. This page is about Kolathur in Chennai (pincode 600099). Other places with the name include:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-teak/85 dark:text-cream/85 font-bodyTa pl-2">
            <li>
              <strong>Kolathur village in Tiruvallur district:</strong> Has its own post office and the pincode <strong>631207</strong>.
            </li>
            <li>
              <strong>Kolathur village in Chengalpattu district:</strong> Located in Chengalpattu taluk.
            </li>
            <li>
              <strong>S. Kolathur (Sunnambu Kolathur):</strong> Part of the Kovilambakkam area in southern Chennai. A separate revenue village named S. Kolathur was created in February 2026.
            </li>
          </ul>
          <p className="text-xs sm:text-sm text-clay font-bodyTa italic">
            Check the district and pincode carefully before you book travel or dispatch parcels.
          </p>
        </section>

        {/* Section 11: Report a local problem */}
        <section aria-labelledby="report-problem" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="report-problem" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream">
            Report a local problem
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            If something in your street needs attention, such as drainage, water supply or lighting, you can send it through the contact form on this site. It opens a direct grievance submission to <strong>MTC N. Thaniga</strong>&apos;s office with your name, street and photo, so the issue can be noticed and followed up on the ground.
          </p>
          <div className="pt-2">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-terracotta text-cream font-mono text-xs font-bold shadow hover:bg-terracotta-dark transition-all"
            >
              <span>Submit a Problem / Grievance to MTC N. Thaniga&apos;s Desk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* Section 12: Frequently Asked Questions */}
        <section aria-labelledby="frequently-asked-questions" className="space-y-4 border-t border-clay/20 pt-6">
          <h2 id="frequently-asked-questions" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-terracotta shrink-0" />
            Frequently asked questions
          </h2>
          
          <div className="divide-y divide-clay/20 rounded-xl border border-clay/30 bg-cream/20 dark:bg-teak/30 p-2 sm:p-4">
            {[
              {
                q: 'What is the pincode of Kolathur, Chennai?',
                a: 'The pincode of Kolathur, Chennai is 600099. The Kolathur sub post office delivers mail in this area.',
              },
              {
                q: 'Where is Kolathur located?',
                a: 'Kolathur is a neighbourhood in north-west Chennai, in the Chennai district of Tamil Nadu. Nearby areas include Villivakkam, Perambur, Madhavaram, Retteri and Ayanavaram.',
              },
              {
                q: 'Which zone and ward is Kolathur in?',
                a: 'Kolathur is in Ward 64 of the Greater Chennai Corporation, within Zone VI, the Thiru. Vi. Ka. Nagar zone.',
              },
              {
                q: 'What is the population of Kolathur?',
                a: 'As per the 2011 Census, Kolathur had a population of 1,10,474.',
              },
              {
                q: 'What is the Kolathur fish market known for?',
                a: 'The Kolathur fish market is known for ornamental (aquarium) fish, not edible fish. It is often described as the second-largest ornamental fish hub in India.',
              },
              {
                q: 'Which RTO office covers Kolathur?',
                a: 'The Regional Transport Office for Chennai (North), registration code TN 05, is at No. 9, Inner Ring Road, Sastri Nagar, Kolathur, Chennai 600099.',
              },
              {
                q: 'Is there a government hospital in Kolathur?',
                a: 'Yes. The Government Periyar Hospital at Periyar Nagar is the main public hospital in the area. A new super speciality block there was inaugurated in February 2025.',
              },
              {
                q: 'Is Kolathur the same as S. Kolathur?',
                a: 'No. S. Kolathur, also known as Sunnambu Kolathur, is in the Kovilambakkam area of southern Chennai and has no connection with Kolathur in north-west Chennai.',
              },
            ].map((faq, idx) => (
              <div key={idx} className="py-3.5 px-2">
                <h3 className="font-bold text-sm sm:text-base text-teak dark:text-cream">
                  {faq.q}
                </h3>
                <p className="text-xs sm:text-sm text-teak/80 dark:text-cream/80 font-bodyTa mt-1 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 13: Related pages to link internally */}
        <section aria-labelledby="related-pages" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="related-pages" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream">
            Related pages and resources
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm font-mono text-terracotta dark:text-turmeric">
            <li>
              <Link href="/kolathur-constituency" className="hover:underline flex items-center gap-1.5 p-2 rounded-lg bg-turmeric/10">
                <ArrowRight className="w-3.5 h-3.5" />
                <span>Kolathur Constituency Guide (2026 Result, MLA, By-Election)</span>
              </Link>
            </li>
            <li>
              <Link href="/#story" className="hover:underline flex items-center gap-1.5 p-2 rounded-lg bg-turmeric/10">
                <ArrowRight className="w-3.5 h-3.5" />
                <span>MTC N. Thaniga: Profile and Journey (1983–2026)</span>
              </Link>
            </li>
            <li>
              <Link href="/#service" className="hover:underline flex items-center gap-1.5 p-2 rounded-lg bg-turmeric/10">
                <ArrowRight className="w-3.5 h-3.5" />
                <span>Vilayilla Unavagam & Muttai Pal Thittam</span>
              </Link>
            </li>
            <li>
              <Link href="/#contact" className="hover:underline flex items-center gap-1.5 p-2 rounded-lg bg-turmeric/10">
                <ArrowRight className="w-3.5 h-3.5" />
                <span>Report a Problem (Contact Form)</span>
              </Link>
            </li>
            <li>
              <Link href="/#gallery" className="hover:underline flex items-center gap-1.5 p-2 rounded-lg bg-turmeric/10">
                <ArrowRight className="w-3.5 h-3.5" />
                <span>Ground Archives: Before & After Photos</span>
              </Link>
            </li>
          </ul>
        </section>

        {/* Section 14: Sources used */}
        <footer className="border-t border-clay/20 pt-6 space-y-2 text-xs text-clay">
          <h3 className="font-mono font-bold uppercase tracking-wider text-teak dark:text-cream text-[11px]">
            Sources used & public registries
          </h3>
          <ul className="space-y-1 font-mono text-[11px] leading-relaxed">
            <li>
              • Wikipedia, Kolathur, Chennai (location, population, ward 64, zone VI, schools, colleges, temples, ornamental fish market)
            </li>
            <li>
              • India Post Pincode Directory (Kolathur Sub Post Office 600099, Tambaram Division)
            </li>
            <li>
              • DT Next (October 2025 – 2026): Reports on Rs 55.5 crore Ornamental Fish Trade Centre & West Mada Street market
            </li>
            <li>
              • PTI / LatestLY (Feb 2025): Government Periyar Hospital super speciality block inauguration
            </li>
            <li>
              • Tamil Nadu Transport Department & RTO Chennai North (TN 05) registry
            </li>
            <li>
              • Tamil Nadu HR & CE Department listing (Arulmigu Somanatha Swamy & Lakshmi Narayana Perumal Temples)
            </li>
          </ul>
        </footer>

      </div>
    </article>
  );
}