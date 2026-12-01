'use client';

import { ArrowUpRight } from 'lucide-react';
import { BRAND_IMAGES } from '@/lib/savi-catalog';
import SafeImage from './SafeImage';

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] bg-[#0A0A0A] text-white overflow-hidden"
    >
      <div className="absolute inset-0">
        <SafeImage
          src={BRAND_IMAGES.hero}
          alt="Savi Waters bottle lineup with a 20L dispenser can flanked by 1L, 500ml and 250ml bottles on white plinths"
          sizes="100vw"
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/20 to-black/75" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-between px-4 sm:px-8 lg:px-12 pb-10 sm:pb-14 pt-32 sm:pt-40">
        <div>
          <h1 className="text-[clamp(3rem,9vw,8rem)] font-medium tracking-[-0.055em] leading-[0.95] max-w-[14ch]">
            Pure water,
            <br />
            every day.
          </h1>
          <p className="mt-7 text-sm leading-relaxed text-white/70 max-w-[38ch]">
            Mineral-balanced packaged drinking water, bottled fresh in Vijayapura
            and delivered across the city.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <a
            href="#range"
            className="h-12 px-6 inline-flex items-center gap-2.5 self-start rounded-full bg-white text-[#0A0A0A] text-sm font-medium hover:bg-white/85 active:scale-[0.97] transition-all"
          >
            Explore range
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <p className="font-mono text-xs text-white/60 tabular-nums">
            7.4 pH · 85 mg/L TDS
          </p>
        </div>
      </div>
    </section>
  );
}
