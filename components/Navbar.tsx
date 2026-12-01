'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { href: '#story', label: 'Story' },
  { href: '#purity', label: 'Purity' },
  { href: '#formats', label: 'Catalog' },
  { href: '#vijayapura', label: 'Vijayapura' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 h-full grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center">
        {/* Zone 1: Minimal Monochrome Wordmark */}
        <div className="flex items-center justify-start">
          <a
            href="#top"
            className="h-10 inline-flex items-center gap-2.5 text-[#0A0A0A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
          >
            <span className="text-[15px] font-semibold tracking-[0.24em]">
              SAVI
            </span>
          </a>
        </div>

        {/* Zone 2: Mathematically Centered Editorial Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center justify-center gap-9 text-[13px] font-medium text-[#52525B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#0A0A0A] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#0A0A0A] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Catalog Jump CTA + Mobile Trigger */}
        <div className="flex items-center justify-end gap-2 shrink-0">
          <a
            href="#formats"
            onClick={() => setMobileMenuOpen(false)}
            className="h-9 px-4 inline-flex items-center justify-center text-[12.5px] font-medium text-white bg-[#0A0A0A] hover:bg-[#262626] active:scale-[0.98] rounded-full transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          >
            View Catalog
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden h-10 w-10 -mr-2 inline-flex items-center justify-center text-[#0A0A0A] active:bg-[#F5F5F5] rounded-full transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Seamless Borderless Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 top-14 bg-black/25 backdrop-blur-[2px] z-30"
            />
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden relative z-40 bg-white px-5 pt-2 pb-4 flex flex-col gap-1 shadow-[0_20px_48px_rgba(10,10,10,0.08)]"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[48px] flex items-center justify-between text-[15px] font-medium text-[#0A0A0A] active:bg-[#F5F5F5] rounded-md px-2 transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#737373]" aria-hidden="true" />
                </a>
              ))}
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
