'use client';

import { useEffect, useState } from 'react';
import type { SaviProduct } from '@/lib/savi-catalog';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import StoryChapters from './StoryChapters';
import PuritySection from './PuritySection';
import CollectionSection from './CollectionSection';
import LocalServiceSection from './LocalServiceSection';
import Footer from './Footer';
import ProductQuickViewModal from './ProductQuickViewModal';

export default function SaviStorefront() {
  const [selectedProduct, setSelectedProduct] = useState<SaviProduct | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A0A0A]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <StoryChapters />
        <PuritySection />
        <CollectionSection
          onSelectProduct={(product) => setSelectedProduct(product)}
        />
        <LocalServiceSection />
      </main>

      <Footer />

      <ProductQuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
