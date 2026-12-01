'use client';

import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-white border-t border-black/10">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="py-12 sm:py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="text-base font-medium leading-snug max-w-[26ch]">
              Pure mineral water, bottled daily in Vijayapura.
            </p>
            <p className="text-xs text-[#737373] mt-4">
              Savidhare Minerals · Est. 2004
            </p>
          </div>

          <address className="not-italic text-xs leading-relaxed text-[#52525B]">
            Savidhare Minerals
            <br />
            Chalukya Nagar, Solapur Road
            <br />
            Opp. Government ITI College
            <br />
            Vijayapura, Karnataka 586101
          </address>

          <div className="text-xs leading-relaxed text-[#52525B]">
            <p>Mon – Sun · 07:00 – 20:30</p>
            <p className="mt-3">IS 14543 · FSSAI</p>
          </div>
        </div>

        <div className="py-8 border-t border-black/10 flex items-end justify-between gap-6">
          <p className="font-script text-6xl sm:text-8xl leading-none select-none">
            Savi
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs text-[#737373] hover:text-[#0A0A0A] transition-colors cursor-pointer"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="py-5 border-t border-black/10 text-xs text-[#9a9a9a]">
          © {new Date().getFullYear()} Savidhare Minerals · Savi Waters
        </div>
      </div>
    </footer>
  );
}
