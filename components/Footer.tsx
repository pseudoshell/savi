'use client';

import { ArrowUpRight, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0A] text-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Architectural Directory Grid */}
        <div className="py-14 sm:py-16 lg:py-24 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-10 border-b border-white/12">
          <div className="md:col-span-4 flex flex-col justify-between gap-7">
            <div>
              <p className="text-xs font-medium text-white/45 mb-3 sm:mb-4">
                Savidhare Minerals · Est. 2004
              </p>
              <p className="text-xl sm:text-2xl font-medium tracking-[-0.03em] leading-[1.2] text-white max-w-[24ch]">
                Pure mineral water, bottled and dispatched daily in Vijayapura.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#formats"
                className="min-h-[44px] sm:min-h-[40px] px-5 inline-flex items-center gap-2 text-xs font-medium text-[#0A0A0A] bg-white hover:bg-[#E5E5E5] active:scale-[0.98] rounded-sm transition-all whitespace-nowrap shrink-0"
              >
                <span>Browse Catalog</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="#vijayapura"
                className="min-h-[44px] inline-flex items-center text-xs font-medium text-white/70 hover:text-white transition-colors whitespace-nowrap"
              >
                Local Supply
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:contents">
            <div className="md:col-span-2">
              <p className="text-xs font-medium text-white/45 mb-3">Explore</p>
              <ul className="space-y-1 text-sm text-white/75">
                <li>
                  <a
                    href="#story"
                    className="min-h-[40px] sm:min-h-0 sm:py-1 inline-flex items-center hover:text-white transition-colors"
                  >
                    Our Story
                  </a>
                </li>
                <li>
                  <a
                    href="#purity"
                    className="min-h-[40px] sm:min-h-0 sm:py-1 inline-flex items-center hover:text-white transition-colors"
                  >
                    Purity &amp; Lab
                  </a>
                </li>
                <li>
                  <a
                    href="#formats"
                    className="min-h-[40px] sm:min-h-0 sm:py-1 inline-flex items-center hover:text-white transition-colors"
                  >
                    Product Catalog
                  </a>
                </li>
                <li>
                  <a
                    href="#vijayapura"
                    className="min-h-[40px] sm:min-h-0 sm:py-1 inline-flex items-center hover:text-white transition-colors"
                  >
                    Vijayapura Fleet
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-medium text-white/45 mb-3">Available Formats</p>
              <ul className="space-y-1 text-sm text-white/75">
                <li>
                  <a
                    href="#formats"
                    className="min-h-[40px] sm:min-h-0 sm:py-1 inline-flex items-center hover:text-white transition-colors"
                  >
                    20L Dispenser Can
                  </a>
                </li>
                <li>
                  <a
                    href="#formats"
                    className="min-h-[40px] sm:min-h-0 sm:py-1 inline-flex items-center hover:text-white transition-colors"
                  >
                    1L &amp; 500ml Cases
                  </a>
                </li>
                <li>
                  <a
                    href="#formats"
                    className="min-h-[40px] sm:min-h-0 sm:py-1 inline-flex items-center hover:text-white transition-colors"
                  >
                    250ml Event Packs
                  </a>
                </li>
                <li>
                  <a
                    href="#vijayapura"
                    className="min-h-[40px] sm:min-h-0 sm:py-1 inline-flex items-center hover:text-white transition-colors"
                  >
                    Retail Stockists
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-3 space-y-5">
            <div>
              <p className="text-xs font-medium text-white/45 mb-2.5">Bottling Plant</p>
              <address className="not-italic text-sm leading-[1.7] text-white/75">
                Savidhare Minerals
                <br />
                Chalukya Nagar, Solapur Road
                <br />
                Opp. Government ITI College
                <br />
                Vijayapura, Karnataka 586101
              </address>
            </div>

            <div>
              <p className="text-xs font-medium text-white/45 mb-1">Dispatch Hours</p>
              <p className="font-mono text-xs text-white/80 tabular-nums">
                Mon – Sun · 07:00 – 20:30
              </p>
            </div>
          </div>
        </div>

        {/* Monumental Architectural Wordmark Sign-Off */}
        <div className="py-7 sm:py-12 border-b border-white/12 select-none">
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-script font-normal text-white text-[clamp(4.25rem,23vw,18.5rem)] leading-[0.9] tracking-normal">
              Savi
            </p>
            <span className="hidden md:block font-mono text-xs text-white/45 tracking-[0.06em] pb-2">
              VIJAYAPURA · KARNATAKA
            </span>
          </div>
        </div>

        {/* Bottom Hairline Colophon */}
        <div className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Savidhare Minerals · Savi Waters.</p>

          <div className="flex items-center justify-between sm:justify-end gap-6">
            <span className="font-mono tabular-nums">IS 14543 · FSSAI</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 text-white/75 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
