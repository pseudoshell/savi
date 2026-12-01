'use client';

import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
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
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/50" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-end px-4 sm:px-8 lg:px-12 pb-12 sm:pb-16 pt-28">
        <p className="label text-white/60 mb-5 sm:mb-7">
          Savidhare Minerals · Packaged Drinking Water · Vijayapura
        </p>
        <h1 className="display text-[clamp(3.4rem,12vw,10rem)] max-w-[15ch]">
          Pure water,
          <br />
          every day.
        </h1>
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#formats"
              className="h-12 px-6 inline-flex items-center gap-2.5 rounded-full bg-white text-[#0A0A0A] text-sm font-medium hover:bg-white/85 active:scale-[0.97] transition-all"
            >
              Explore catalog
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <p className="label text-white/60">7.4 pH · 85 mg/L TDS</p>
          </div>
          <a
            href="#story"
            className="inline-flex items-center gap-2 label text-white/60 hover:text-white transition-colors"
          >
            Scroll to explore
            <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="absolute right-4 top-24 z-10 hidden rounded-[20px] border border-white/20 bg-black/25 p-5 sm:block lg:right-12 lg:w-[240px]">
        <p className="label text-white/50">The Savi standard</p>
        <p className="mt-4 text-3xl font-medium tracking-[-0.05em] text-white">
          85 <span className="text-sm text-white/50">mg/L</span>
        </p>
        <p className="mt-1 text-xs text-white/60">
          Crisp mineral balance, verified hourly.
        </p>
      </div>
    </section>
  );
}
