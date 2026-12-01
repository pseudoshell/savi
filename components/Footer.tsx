'use client';

import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#0A0A0A] text-white">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="py-10 sm:py-14 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 border-b border-white/10">
          <div>
            <p className="text-sm font-medium leading-snug max-w-[28ch]">
              Pure mineral water, bottled daily in Vijayapura.
            </p>
            <p className="label text-white/40 mt-4">Savidhare Minerals · Est. 2004</p>
          </div>
          <address className="not-italic text-xs leading-relaxed text-white/55">
            Savidhare Minerals
            <br />
            Chalukya Nagar, Solapur Road
            <br />
            Opp. Government ITI College
            <br />
            Vijayapura, Karnataka 586101
          </address>
          <div className="text-xs text-white/55 leading-relaxed">
            <p>Mon – Sun · 07:00 – 20:30</p>
            <p className="mt-3">IS 14543 · FSSAI</p>
          </div>
        </div>

        <div className="py-8 sm:py-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <p className="font-script text-5xl sm:text-7xl leading-none">Savi</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 label text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="py-5 border-t border-white/10 label text-white/40">
          © {new Date().getFullYear()} Savidhare Minerals · Savi Waters
        </div>
      </div>
    </footer>
  );
}
