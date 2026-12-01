'use client';

import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#0A0A0A] text-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="py-7 flex items-center justify-between border-b border-white/10">
          <span className="text-sm font-semibold tracking-[0.24em]">SAVI</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs text-white/50 hover:text-white transition-colors cursor-pointer"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <p className="font-script text-[clamp(4rem,12vw,10rem)] leading-[0.85] select-none">
              Savi
            </p>
            <p className="mt-8 text-sm text-white/50 max-w-[32ch] leading-relaxed">
              Pure mineral water, bottled daily in Vijayapura.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-8">
            <div>
              <p className="text-xs text-white/40">Bottling plant</p>
              <address className="mt-4 not-italic text-xs leading-relaxed text-white/55">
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
              <p className="text-xs text-white/40">Dispatch</p>
              <p className="mt-4 text-xs text-white/55 leading-relaxed">
                Mon – Sun
                <br />
                07:00 – 20:30
              </p>
              <p className="mt-8 text-xs text-white/40">Certification</p>
              <p className="mt-4 text-xs text-white/55">IS 14543 · FSSAI</p>
            </div>
          </div>
        </div>

        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Savidhare Minerals · Savi Waters</p>
          <p>Vijayapura · Karnataka</p>
        </div>
      </div>
    </footer>
  );
}
