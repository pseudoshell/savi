'use client';

import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0A] text-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="py-12 sm:py-16 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <div>
            <p className="text-xs font-medium text-white/45">
              Savidhare Minerals · Est. 2004
            </p>
            <p className="mt-3 text-base sm:text-lg font-medium tracking-[-0.02em] text-white max-w-[34ch]">
              Pure mineral water, bottled and dispatched daily in Vijayapura.
            </p>
          </div>
          <p className="font-mono text-[11px] leading-relaxed text-white/45">
            Chalukya Nagar, Solapur Road
            <br />
            Vijayapura, Karnataka 586101
            <span className="mt-2 block tabular-nums">
              07:00 – 20:30 · Mon – Sun
            </span>
          </p>
        </div>

        <div className="py-8 sm:py-10 border-t border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <p className="font-script text-[clamp(3.5rem,12vw,8rem)] leading-[0.9] select-none">
            Savi
          </p>
          <p className="font-mono text-[11px] tracking-[0.06em] text-white/45 sm:pb-2">
            VIJAYAPURA · KARNATAKA · SINCE 2004
          </p>
        </div>

        <div className="py-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] text-white/50">
          <p>© {new Date().getFullYear()} Savidhare Minerals · Savi Waters.</p>
          <div className="flex items-center justify-between sm:justify-end gap-6">
            <span className="font-mono tabular-nums">IS 14543 · FSSAI</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              Back to top
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
