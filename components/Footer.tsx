'use client';

import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#0A0A0A] text-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="py-20 sm:py-28 flex flex-col lg:flex-row lg:items-start justify-between gap-12">
          <div>
            <p className="text-sm font-semibold tracking-[0.24em]">SAVI</p>
            <h2 className="mt-8 text-2xl sm:text-4xl font-medium tracking-[-0.035em] max-w-[20ch]">
              Pure mineral water, bottled daily in Vijayapura.
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <address className="not-italic text-xs leading-relaxed text-white/55">
              Savidhare Minerals
              <br />
              Chalukya Nagar, Solapur Road
              <br />
              Opp. Government ITI College
              <br />
              Vijayapura, Karnataka 586101
            </address>
            <div className="text-xs leading-relaxed text-white/55">
              <p>Mon – Sun</p>
              <p className="mt-1">07:00 – 20:30</p>
              <p className="mt-8">IS 14543</p>
              <p className="mt-1">FSSAI</p>
            </div>
          </div>
        </div>

        <div className="py-8 border-t border-white/10 flex items-end justify-between gap-6">
          <p className="font-script text-6xl sm:text-8xl leading-none select-none">
            Savi
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs text-white/55 hover:text-white transition-colors cursor-pointer"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="py-5 border-t border-white/10 text-xs text-white/40">
          © {new Date().getFullYear()} Savidhare Minerals · Savi Waters
        </div>
      </div>
    </footer>
  );
}
