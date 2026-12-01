'use client';

import { memo, useCallback, useEffect, useState } from 'react';
import type { SaviProduct } from '@/lib/savi-catalog';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import StoryChapters from './StoryChapters';
import PuritySection from './PuritySection';
import CertificationsSection from './CertificationsSection';
import CollectionSection from './CollectionSection';
import LocalServiceSection from './LocalServiceSection';
import Footer from './Footer';
import ProductQuickViewModal from './ProductQuickViewModal';

// Keep the animation-heavy sections out of the modal's render path.
const TopSections = memo(function TopSections() {
  return (
    <>
      <HeroSection />
      <StoryChapters />
      <PuritySection />
      <CertificationsSection />
    </>
  );
});

const MemoLocalService = memo(LocalServiceSection);
const MemoFooter = memo(Footer);

export default function SaviStorefront() {
  const [selectedProduct, setSelectedProduct] = useState<SaviProduct | null>(null);

  const handleSelectProduct = useCallback((product: SaviProduct) => {
    setSelectedProduct(product);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Prevent the browser from restoring a previous scroll position on load.
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';

    const goToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };

    goToTop();
    const frame = requestAnimationFrame(goToTop);
    window.addEventListener('load', goToTop);
    window.addEventListener('pageshow', goToTop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('load', goToTop);
      window.removeEventListener('pageshow', goToTop);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A0A0A]">
      <Navbar />

      <main className="flex-1">
        <TopSections />
        <CollectionSection onSelectProduct={handleSelectProduct} />
        <MemoLocalService />
      </main>

      <MemoFooter />

      <ProductQuickViewModal product={selectedProduct} onClose={handleClose} />
    </div>
  );
}
