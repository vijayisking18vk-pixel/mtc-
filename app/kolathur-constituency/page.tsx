import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { 
  Building2, 
  Vote, 
  HelpCircle, 
  MapPin, 
  Calendar, 
  ArrowRight, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle,
  FileText
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Kolathur Constituency: MLA, 2026 Result and Next Candidate',
  description:
    'Kolathur assembly constituency in Chennai: 2026 result, the late MLA V.S. Babu, by-election status and who may contest next.',
  keywords: [
    'kolathur constituency',
    'kolathur chennai tamil nadu',
    'kolathur assembly constituency',
    'kolathur mla',
    'kolathur candidates 2026',
    'mk stalin constituency 2026',
    'Kolthur',
    'MTC N. Thaniga',
    'TVK Kolathur',
    'Chennai by-election',
  ],
  alternates: {
    canonical: `${siteConfig.domain}/kolathur-constituency`,
  },
  openGraph: {
    title: 'Kolathur Constituency: MLA, 2026 Result and Next Candidate',
    description:
      'Kolathur assembly constituency in Chennai: 2026 result, the late MLA V.S. Babu, by-election status and who may contest next.',
    url: `${siteConfig.domain}/kolathur-constituency`,
    type: 'article',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Map of Kolathur assembly constituency in Chennai, Tamil Nadu',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kolathur Constituency: MLA, 2026 Result and Next Candidate',
    description:
      'Kolathur assembly constituency in Chennai: 2026 result, the late MLA V.S. Babu, by-election status and who may contest next.',
    images: ['/og-image.jpg'],
  },
};

export default function KolathurConstituencyPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Where is Kolathur?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Kolathur is a locality and assembly constituency in the Chennai district of Tamil Nadu, in north Chennai.',
        },
      },
      {
        '@type': 'Question',
        name: 'Who is the Kolathur MLA now?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The seat is vacant. The last MLA, V.S. Babu of TVK, died on 19 November 2026. A by-election is needed to elect a new MLA.',
        },
      },
      {
        '@type': 'Question',
        name: 'Who won Kolathur in 2026?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'V.S. Babu of TVK won with 82,997 votes, defeating M.K. Stalin of the DMK, who polled 74,202, by 8,795 votes.',
        },
      },
      {
        '@type': 'Question',
        name: "Was Kolathur M.K. Stalin's constituency?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Yes. M.K. Stalin represented Kolathur from 2011 and won in 2011, 2016 and 2021. He lost the seat to TVK's V.S. Babu in the 2026 Assembly election.",
        },
      },
      {
        '@type': 'Question',
        name: 'When is the Kolathur by-election?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No date had been announced when this page was last checked. The Election Commission usually fills a vacant assembly seat within six months. Check the Election Commission of India website for the official schedule.',
        },
      },
      {
        '@type': 'Question',
        name: 'Who is the next MLA candidate for Kolathur constituency?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "No party has officially announced a candidate yet. Each party selects its own candidate after the by-election is notified. MTC N. Thaniga, TVK's Chennai North West District Secretary, is one of the local TVK leaders known for ground-level work in the area, but he has not been announced as a candidate.",
        },
      },
      {
        '@type': 'Question',
        name: 'Who is MTC N. Thaniga?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'MTC N. Thaniga is the Chennai North West District Secretary of TVK. Born in Egmore, Chennai in 1983, he worked as an electrician, carpenter and painter before becoming an MTC bus driver. He has been with the Vijay Rasigar Mandram since 1998 and is known as a Makkal Sevagar for his community work.',
        },
      },
    ],
  };

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'MTC N. Thaniga',
    alternateName: 'MTC N. தணிகா',
    birthDate: '1983-05-28',
    birthPlace: {
      '@type': 'Place',
      name: 'Egmore, Chennai, Tamil Nadu, India',
    },
    jobTitle: 'Chennai North West District Secretary, TVK',
    affiliation: {
      '@type': 'Organization',
      name: 'Tamilaga Vettri Kazhagam (TVK)',
    },
    workLocation: {
      '@type': 'Place',
      name: 'Kolathur Constituency, Chennai, Tamil Nadu, India',
    },
    description:
      'MTC N. Thaniga (MTC N. தணிகா) is the Chennai North West District Secretary of TVK, serving the Kolathur Constituency and Chennai grassroots community.',
    url: siteConfig.domain,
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
        name: 'Kolathur Constituency',
        item: `${siteConfig.domain}/kolathur-constituency`,
      },
    ],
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6 text-xs font-mono text-clay/80 flex items-center gap-2">
        <Link href="/" className="hover:text-terracotta hover:underline">
          Home
        </Link>
        <span>/</span>
        <span className="text-teak dark:text-cream font-semibold">Kolathur Constituency</span>
      </nav>

      {/* Verification Notice Banner */}
      <div className="mb-8 p-3.5 sm:p-4 rounded-xl bg-turmeric/15 border border-turmeric/40 flex items-start gap-3 text-xs font-mono text-teak dark:text-cream">
        <Calendar className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block text-terracotta uppercase tracking-wider">
            Factsheet Status · Last Checked: 30 November 2026
          </span>
          <p className="text-teak/80 dark:text-cream/80 font-sans mt-0.5">
            Facts about the by-election and candidates evolve rapidly. This neutral civic dossier is refreshed against verified notifications and court records.
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-[#FFFDF9] dark:bg-[#2D190E] border border-clay/40 rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-sm space-y-8 sm:space-y-10">
        
        {/* Header / H1 */}
        <header className="border-b border-clay/20 pb-6 sm:pb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-turmeric/20 text-terracotta dark:text-turmeric text-xs font-bold font-mono mb-3">
            <Building2 className="w-3.5 h-3.5 text-turmeric" />
            ELECTION & CONSTITUENCY DOSSIER
          </span>
          <h1 className="font-displayTa text-3xl sm:text-4xl lg:text-5xl font-bold text-teak dark:text-cream leading-tight">
            Kolathur Assembly Constituency: Chennai&apos;s Closely Watched Seat
          </h1>
          <p className="text-base sm:text-lg text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed mt-4">
            Kolathur is one of the assembly constituencies in Chennai, Tamil Nadu. It became one of the most watched seats in the state in 2026, when TVK&apos;s V.S. Babu defeated M.K. Stalin there. Babu passed away on 19 November 2026, which leaves the Kolathur constituency without an MLA until a by-election is held. This page explains where things stand, using the latest information we could verify.
          </p>
        </header>

        {/* Section 1: Where is Kolathur in Chennai? */}
        <section aria-labelledby="where-is-kolathur" className="space-y-3">
          <h2 id="where-is-kolathur" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream flex items-center gap-2">
            <MapPin className="w-5 h-5 text-terracotta shrink-0" />
            Where is Kolathur in Chennai?
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            Kolathur is a locality and assembly constituency in the Chennai district of Tamil Nadu. The Election Commission recorded 2,81,197 voters in the constituency at the 2021 Assembly election: 1,37,525 men, 1,43,605 women and 67 voters of the third gender. Voter rolls were revised before the 2026 election, so use the Election Commission&apos;s current figures for anything official.
          </p>
          <p className="text-xs sm:text-sm text-clay/90 font-bodyTa italic">
            Note: Residents and web searchers occasionally look up the locality using the phonetic spelling &ldquo;Kolthur&rdquo; (a common spelling variation), but official postal and electoral records index it as Kolathur, Chennai 600099.
          </p>
        </section>

        {/* Section 2: Who was the Kolathur MLA? */}
        <section aria-labelledby="who-was-the-mla" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="who-was-the-mla" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream">
            Who was the Kolathur MLA?
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            The seat was created after delimitation before the 2011 election. M.K. Stalin held it from 2011 and won in 2011, 2016 and 2021. In the 2026 Assembly election it passed to V.S. Babu of the Tamilaga Vettri Kazhagam (TVK). Babu had joined TVK on 7 February 2026 and earlier served as MLA for Purasawalkam from 2006 to 2011.
          </p>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            Babu died at MGM Healthcare in Chennai on 19 November 2026, aged 75. TVK leaders and other parties paid tribute to him.
          </p>
        </section>

        {/* Section 3: Kolathur candidates 2026 and the result */}
        <section aria-labelledby="election-result-2026" className="space-y-4 border-t border-clay/20 pt-6">
          <h2 id="election-result-2026" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream flex items-center gap-2">
            <Vote className="w-5 h-5 text-terracotta shrink-0" />
            Kolathur candidates 2026 and the result
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            The 2026 contest in Kolathur was mainly three-cornered, between the DMK, the AIADMK and TVK. A total of 35 candidates were in the fray.
          </p>

          {/* Result Table */}
          <div className="overflow-x-auto rounded-xl border border-clay/40 bg-cream/30 dark:bg-teak/40">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-bodyTa">
              <thead>
                <tr className="bg-clay/15 dark:bg-clay/20 text-teak dark:text-cream font-mono font-bold uppercase text-[11px] sm:text-xs tracking-wider border-b border-clay/30">
                  <th className="py-3 px-4">Candidate</th>
                  <th className="py-3 px-4">Party</th>
                  <th className="py-3 px-4 text-right">Votes Polled</th>
                  <th className="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-clay/20">
                <tr className="bg-turmeric/20 border-l-4 border-turmeric">
                  <td className="py-3.5 px-4 font-bold text-teak dark:text-cream">V.S. Babu</td>
                  <td className="py-3.5 px-4 font-mono font-black text-terracotta dark:text-turmeric">TVK</td>
                  <td className="py-3.5 px-4 text-right font-mono font-bold text-terracotta dark:text-turmeric">82,997</td>
                  <td className="py-3.5 px-4 text-center font-bold text-terracotta dark:text-turmeric">Won (+8,795)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-teak dark:text-cream">M.K. Stalin</td>
                  <td className="py-3.5 px-4 font-mono text-teak/80 dark:text-cream/80">DMK</td>
                  <td className="py-3.5 px-4 text-right font-mono">74,202</td>
                  <td className="py-3.5 px-4 text-center text-clay">Runner-up</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            Babu won by 8,795 votes. The AIADMK candidate was a former Chennai councillor, whose name is spelled differently across news reports (Santhanakrishnan). Stalin later petitioned the Madras High Court over the result, and the court dismissed it as not maintainable.
          </p>
        </section>

        {/* Section 4: Kolathur by-election: what happens next */}
        <section aria-labelledby="by-election-status" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="by-election-status" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream">
            Kolathur by-election: what happens next
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            When an assembly seat falls vacant, the Election Commission generally has to fill it by a by-election within six months, as long as the assembly has more than a year of its term left. At the time of writing, we found no announced date for a Kolathur by-election and no official candidate list. Check the Election Commission of India and the Tamil Nadu Chief Electoral Officer website for the schedule once it is notified.
          </p>
        </section>

        {/* Section 5: Who could be the next MLA candidate for Kolathur? */}
        <section aria-labelledby="next-candidate" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="next-candidate" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream">
            Who could be the next MLA candidate for Kolathur?
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            No party has announced a candidate for Kolathur as of 30 November 2026. Each party chooses its own candidate, and nominations open only after the Election Commission notifies the by-election.
          </p>
          <div className="p-4 rounded-xl bg-turmeric/10 border-l-4 border-turmeric text-sm sm:text-base text-teak/90 dark:text-cream/90 font-bodyTa leading-relaxed">
            <p>
              One of the local TVK leaders with long ground-level experience in this part of Chennai is <strong>MTC N. Thaniga</strong>, the party&apos;s Chennai North West District Secretary. He is a former Chennai MTC bus driver, has been with Vijay&apos;s movement since 1998, and is known for on-the-ground work on drainage and water issues and for community schemes such as Vilayilla Unavagam and Muttai Pal Thittam. He has not been announced as a candidate. This page will be updated if the party names one.
            </p>
          </div>
        </section>

        {/* Section 6: Local issues in Kolathur */}
        <section aria-labelledby="local-issues" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="local-issues" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream">
            Local issues in Kolathur
          </h2>
          <p className="text-sm sm:text-base text-teak/80 dark:text-cream/80 font-bodyTa leading-relaxed">
            Residents and local leaders often raise drainage, water supply and road conditions as day-to-day concerns in this part of Chennai. If you want a problem noticed, you can send it through the contact form on this site with your street and a photo.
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

        {/* Section 7: Frequently Asked Questions (FAQ) */}
        <section aria-labelledby="frequently-asked-questions" className="space-y-4 border-t border-clay/20 pt-6">
          <h2 id="frequently-asked-questions" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-terracotta shrink-0" />
            Frequently asked questions
          </h2>
          
          <div className="divide-y divide-clay/20 rounded-xl border border-clay/30 bg-cream/20 dark:bg-teak/30 p-2 sm:p-4">
            {[
              {
                q: 'Where is Kolathur?',
                a: 'Kolathur is a locality and assembly constituency in the Chennai district of Tamil Nadu, in north Chennai.',
              },
              {
                q: 'Who is the Kolathur MLA now?',
                a: 'The seat is vacant. The last MLA, V.S. Babu of TVK, died on 19 November 2026. A by-election is needed to elect a new MLA.',
              },
              {
                q: 'Who won Kolathur in 2026?',
                a: 'V.S. Babu of TVK won with 82,997 votes, defeating M.K. Stalin of the DMK, who polled 74,202, by 8,795 votes.',
              },
              {
                q: 'Who were the Kolathur candidates in 2026?',
                a: 'The main candidates were V.S. Babu (TVK), M.K. Stalin (DMK) and the AIADMK candidate, along with other party and independent candidates. A total of 35 candidates contested.',
              },
              {
                q: "Was Kolathur M.K. Stalin's constituency?",
                a: "Yes. M.K. Stalin represented Kolathur from 2011 and won in 2011, 2016 and 2021. He lost the seat to TVK's V.S. Babu in the 2026 Assembly election.",
              },
              {
                q: 'When is the Kolathur by-election?',
                a: 'No date had been announced when this page was last checked. The Election Commission usually fills a vacant assembly seat within six months. Check the Election Commission of India website for the official schedule.',
              },
              {
                q: 'Who is the next MLA candidate for Kolathur constituency?',
                a: "No party has officially announced a candidate yet. Each party selects its own candidate after the by-election is notified. MTC N. Thaniga, TVK's Chennai North West District Secretary, is one of the local TVK leaders known for ground-level work in the area, but he has not been announced as a candidate.",
              },
              {
                q: 'Who is MTC N. Thaniga?',
                a: 'MTC N. Thaniga is the Chennai North West District Secretary of TVK. Born in Egmore, Chennai in 1983, he worked as an electrician, carpenter and painter before becoming an MTC bus driver. He has been with the Vijay Rasigar Mandram since 1998 and is known as a Makkal Sevagar for his community work.',
              },
              {
                q: 'How many voters are there in Kolathur?',
                a: "The Election Commission recorded 2,81,197 voters in 2021. The roll has been revised since, so check the current figure on the Election Commission's voter services portal.",
              },
              {
                q: 'How can I check my name on the Kolathur voter list?',
                a: "Search your name on the Election Commission's voter services portal or call the Voter Helpline on 1950, and keep your EPIC (voter ID) number ready.",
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

        {/* Section 8: Related pages to link internally */}
        <section aria-labelledby="related-pages" className="space-y-3 border-t border-clay/20 pt-6">
          <h2 id="related-pages" className="font-displayTa text-xl sm:text-2xl font-bold text-teak dark:text-cream">
            Related pages and resources
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm font-mono text-terracotta dark:text-turmeric">
            <li>
              <Link href="/know-kolathur" className="hover:underline flex items-center gap-1.5 p-2 rounded-lg bg-turmeric/10">
                <ArrowRight className="w-3.5 h-3.5" />
                <span>Know Kolathur: Local Area Guide & Pincode</span>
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
                <span>Ground Archives: Field Service Records</span>
              </Link>
            </li>
          </ul>
        </section>

        {/* Section 9: Sources used */}
        <footer className="border-t border-clay/20 pt-6 space-y-2 text-xs text-clay">
          <h3 className="font-mono font-bold uppercase tracking-wider text-teak dark:text-cream text-[11px]">
            Sources used & verified
          </h3>
          <ul className="space-y-1 font-mono text-[11px] leading-relaxed">
            <li>
              • Onmanorama (19 Nov 2026): V.S. Babu passing away in Chennai
            </li>
            <li>
              • The News Minute: TVK Kolathur MLA V.S. Babu background & 2026 election results
            </li>
            <li>
              • The South First: Details on MGM Healthcare and age of late MLA
            </li>
            <li>
              • Deccan Herald: Kolathur tenure since 2011 delimitation and TVK joining date
            </li>
            <li>
              • LiveLaw: Madras High Court dismissal of election petition
            </li>
            <li>
              • Election Commission of India & Tamil Nadu Chief Electoral Officer electoral registries
            </li>
          </ul>
        </footer>

      </div>
    </article>
  );
}
