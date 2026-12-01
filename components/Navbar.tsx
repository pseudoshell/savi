'use client';

import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 h-14 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_rgba(10,10,10,0.04)]'
          : 'bg-white'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 h-full grid grid-cols-2 items-center">
        <div className="flex items-center justify-start">
          <a
            href="#top"
            className="h-10 inline-flex items-center text-[#0A0A0A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
          >
            <span className="text-[15px] font-semibold tracking-[0.24em]">
              SAVI
            </span>
          </a>
        </div>

        <div className="flex items-center justify-end">
          <a
            href="#formats"
            className="h-9 px-4 inline-flex items-center justify-center text-[12.5px] font-medium text-white bg-[#0A0A0A] hover:bg-[#262626] active:scale-[0.98] rounded-full transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          >
            View Catalog
          </a>
        </div>
      </div>
    </header>
  );
}
