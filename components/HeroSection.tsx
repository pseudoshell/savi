'use client';

import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { BRAND_IMAGES } from '@/lib/savi-catalog';
import SafeImage from './SafeImage';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="min-h-[calc(100svh-56px)] md:min-h-[calc(100dvh-56px)] bg-white text-[#0A0A0A] flex flex-col justify-between pt-10 sm:pt-14 lg:pt-16 pb-5 sm:pb-8"
    >
      {/* Top Swiss Editorial Lockup — Tuned for Single-Screen Mobile Framing */}
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 lg:px-12 pb-6 sm:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-medium text-[#0A0A0A] text-[clamp(2.5rem,11vw,5.75rem)] leading-[0.94] tracking-[-0.045em] text-balance">
              Pure water for Vijayapura.
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col lg:items-end justify-between gap-4 lg:pb-2">
            <p className="text-[13px] sm:text-sm text-[#737373] lg:text-right leading-relaxed">
              Savidhare Minerals · Since 2004
              <br />
              <span className="font-mono text-xs text-[#0A0A0A] tabular-nums">
                7.4 pH · 85 mg/L TDS
              </span>
            </p>

            <a
              href="#formats"
              className="w-full sm:w-auto min-h-[48px] sm:min-h-[44px] px-6 inline-flex items-center justify-center gap-2.5 text-sm sm:text-[13px] font-medium text-white bg-[#0A0A0A] hover:bg-[#262626] active:scale-[0.98] rounded-sm transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
            >
              <span>Explore Catalog</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Un-scrimmed Full-Width Monochrome Photograph — Bottle Framed Perfectly on Mobile Portrait */}
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 lg:px-12 flex-1 flex flex-col">
        <div className="relative flex-1 min-h-[300px] sm:min-h-[440px] lg:min-h-[520px] w-full overflow-hidden bg-[#141414]">
          <motion.div
            style={{ scale: mediaScale }}
            className="absolute inset-0 will-change-transform"
          >
            <SafeImage
              src={BRAND_IMAGES.hero}
              alt="Savi Waters bottle lineup with a 20L dispenser can in the centre flanked by 1L, 500ml, and 250ml bottles on a light studio background"
              title="SAVI"
              priority
              sizes="(max-width: 1400px) 100vw, 1400px"
              className="object-cover object-center"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
