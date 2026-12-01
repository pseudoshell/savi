'use client';

import { memo, useCallback, useState } from 'react';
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
