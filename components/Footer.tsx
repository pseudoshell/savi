'use client';

import { ArrowUp, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#0A0A0A] text-white overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="label text-white/40">Savidhare Minerals · Est. 2004</p>
            <h2 className="display text-[clamp(2rem,5vw,4rem)] mt-6 max-w-[20ch]">
              Pure mineral water, bottled daily in Vijayapura.
            </h2>
            <a
              href="#formats"
              className="mt-8 h-11 px-5 inline-flex items-center gap-2 rounded-full bg-white text-[#0A0A0A] text-xs font-medium hover:bg-white/85 transition-colors"
            >
              Browse catalog
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 grid grid-cols-2 gap-8">
            <div>
              <p className="label text-white/40">Plant</p>
              <address className="mt-4 not-italic text-xs leading-relaxed text-white/60">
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
              <p className="label text-white/40">Dispatch</p>
              <p className="mt-4 text-xs text-white/60 leading-relaxed">
                Mon – Sun
                <br />
                <span className="font-mono">07:00 – 20:30</span>
              </p>
              <p className="mt-6 label text-white/40">Certification</p>
              <p className="mt-3 label text-white/60">IS 14543 · FSSAI</p>
            </div>
          </div>
        </div>

        <div className="pb-6 sm:pb-10 select-none">
          <p className="font-medium tracking-[-0.075em] leading-[0.72] text-[clamp(5.5rem,26vw,26rem)] whitespace-nowrap">
            SAVI
          </p>
        </div>

        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="label text-white/40">
            © {new Date().getFullYear()} Savidhare Minerals · Savi Waters
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 label text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20">
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
