'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { BRAND_IMAGES } from '@/lib/savi-catalog';
import SafeImage from './SafeImage';

const STORY_CHAPTERS = [
  {
    id: 'chapter-01',
    number: '01',
    label: 'The Name',
    year: 'Savi · ಸವಿ',
    headline: 'Sweet clarity on the very first sip.',
    copy: 'In Kannada, Savi means sweet. Not sugary—just water calibrated so light and soft at 85 mg/L TDS that you taste purity instead of minerals.',
    caption: 'Balanced 7.4 pH · Calcium 18 mg/L · Magnesium 7 mg/L',
    image: BRAND_IMAGES.pureStory,
    imageAlt: 'Pure. On top. campaign image of a Savi water bottle on a white pedestal surrounded by water splashes against a blue backdrop',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'chapter-02',
    number: '02',
    label: 'The Origin',
    year: 'Est. 2004',
    headline: 'Built for Vijayapura’s 42°C Deccan summers.',
    copy: 'Plateau groundwater naturally runs hard. Over twenty years ago, Savidhare Minerals opened a closed-loop RO and ozonation plant on Solapur Road so our city never had to settle.',
    caption: 'Chalukya Nagar, Solapur Road · Enclosed SS-316 Piping',
    image: BRAND_IMAGES.deccanStory,
    imageAlt: 'Pure. Anywhere. campaign image of a Savi 20L dispenser can in sunlit desert dunes with a fennec fox',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'chapter-03',
    number: '03',
    label: 'The Freshness',
    year: 'Same Day',
    headline: 'Never baked in distant highway warehouses.',
    copy: 'National cases often sit for months in transit godowns. Every Savi bottle and 5-wash hot-sanitized 20L jar moves from our cleanroom to your street within hours of hourly lab clearance.',
    caption: 'Zero Manual Contact · Tamper-Evident Batch Sealing',
    image: BRAND_IMAGES.processStory,
    imageAlt: 'Fresh water, right on your route. campaign image of a Savi billboard above a busy highway',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'chapter-04',
    number: '04',
    label: 'The City',
    year: 'Daily Fleet',
    headline: 'From 7 AM home refills to 2,000-guest weddings.',
    copy: 'Whether it is a morning 20L jar in Adarsh Nagar, a clinic on BLDE Road, or a grand kalyana mantapa banquet on Station Road—our local vans show up on schedule, 365 days a year.',
    caption: 'Direct Vijayapura Neighborhood Dispatch · 7 AM – 8:30 PM',
    image: BRAND_IMAGES.homeStory,
    imageAlt: 'Safe for the whole family. campaign image of a family sharing Savi water in steel tumblers at a sunlit dining table',
    aspect: 'aspect-[4/5]',
  },
];

export default function StoryChapters() {
  const [activeChapter, setActiveChapter] = useState(0);

  return (
    <section
      id="story"
      className="py-16 sm:py-24 lg:py-36 bg-white text-[#0A0A0A] border-t border-black/[0.08]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Chapter Rail (Desktop) + Horizontal Swipe Rail (Mobile) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs font-medium text-[#737373] mb-3 sm:mb-4">
              The Story of Savidhare Minerals
            </p>
            <h2 className="font-medium text-2xl sm:text-4xl leading-[1.08] tracking-[-0.035em] text-[#0A0A0A] text-balance mb-6 lg:mb-10">
              Twenty years of pouring pure water for one city.
            </h2>

            <nav
              aria-label="Brand story chapters"
              className="flex lg:hidden items-center gap-6 overflow-x-auto no-scrollbar border-y border-black/10 py-1 -mx-4 px-4"
            >
              {STORY_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeChapter;
                return (
                  <a
                    key={chapter.id}
                    href={`#${chapter.id}`}
                    onClick={() => setActiveChapter(idx)}
                    className={`min-h-[44px] inline-flex items-center gap-2 text-xs whitespace-nowrap shrink-0 transition-colors ${
                      isActive ? 'text-[#0A0A0A] font-semibold' : 'text-[#737373]'
                    }`}
                  >
                    <span className="font-mono tabular-nums">{chapter.number}</span>
                    <span>{chapter.label}</span>
                  </a>
                );
              })}
            </nav>

            <nav
              aria-label="Brand story chapters desktop"
              className="hidden lg:block border-t border-black/10"
            >
              {STORY_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeChapter;
                return (
                  <a
                    key={chapter.id}
                    href={`#${chapter.id}`}
                    onClick={() => setActiveChapter(idx)}
                    className={`py-3.5 border-b border-black/10 flex items-center justify-between gap-4 text-xs transition-colors ${
                      isActive
                        ? 'text-[#0A0A0A] font-medium'
                        : 'text-[#888888] hover:text-[#0A0A0A]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono tabular-nums">{chapter.number}</span>
                      <span>{chapter.label}</span>
                    </span>
                    <span className="font-mono text-[11px] tabular-nums">
                      {chapter.year}
                    </span>
                  </a>
                );
              })}
            </nav>
          </aside>

          {/* Right Unfolding Full-Color Visual Story Chapters */}
          <div className="lg:col-span-8 space-y-16 sm:space-y-24 lg:space-y-32">
            {STORY_CHAPTERS.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                id={chapter.id}
                onViewportEnter={() => setActiveChapter(idx)}
                viewport={{ amount: 0.35 }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="scroll-mt-20 lg:scroll-mt-28"
              >
                <div className="flex items-baseline justify-between gap-4 pb-4 sm:pb-5 mb-5 sm:mb-6 border-b border-black/10">
                  <span className="font-mono text-xs text-[#737373] tabular-nums">
                    {chapter.number} · {chapter.label}
                  </span>
                  <span className="font-mono text-xs text-[#737373] tabular-nums">
                    {chapter.year}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 mb-6 sm:mb-8 items-end">
                  <h3 className="md:col-span-7 font-medium text-2xl sm:text-3xl leading-[1.12] tracking-[-0.03em] text-[#0A0A0A] text-balance">
                    {chapter.headline}
                  </h3>
                  <p className="md:col-span-5 text-sm leading-[1.65] text-[#52525B]">
                    {chapter.copy}
                  </p>
                </div>

                <div
                  className={`relative ${chapter.aspect} w-full overflow-hidden bg-[#F5F5F5]`}
                >
                  <SafeImage
                    src={chapter.image}
                    alt={chapter.imageAlt}
                    title={chapter.headline}
                    sizes="(max-width: 1024px) 100vw, 62vw"
                    className="object-cover"
                  />
                </div>

                <p className="mt-2.5 font-mono text-[11px] text-[#737373] tabular-nums leading-relaxed">
                  {chapter.caption}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
