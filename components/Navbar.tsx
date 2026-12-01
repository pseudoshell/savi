'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-black/10 text-[#0A0A0A]'
          : 'bg-transparent text-white'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4"
          aria-label="Savi Waters — back to top"
        >
          <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
          <span className="text-sm font-semibold tracking-[0.22em]">SAVI</span>
        </a>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline label opacity-60 mr-3">
            Vijayapura · Est. 2004
          </span>
          <a
            href="#formats"
            className={`h-10 px-5 inline-flex items-center gap-2 rounded-full text-xs font-medium transition-all active:scale-[0.97] ${
              scrolled
                ? 'bg-[#0A0A0A] text-white hover:bg-[#333333]'
                : 'bg-white text-[#0A0A0A] hover:bg-white/85'
            }`}
          >
            View Catalog
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
