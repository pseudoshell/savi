'use client';

import { useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { SaviProduct } from '@/lib/savi-catalog';
import SafeImage from './SafeImage';

interface ProductQuickViewModalProps {
  product: SaviProduct | null;
  onClose: () => void;
}

export default function ProductQuickViewModal({
  product,
  onClose,
}: ProductQuickViewModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
          />

          {/* Native Bottom Sheet on Mobile -> Centered Architectural Modal on Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[92dvh] flex flex-col md:grid md:grid-cols-12 bg-white rounded-t-2xl sm:rounded-none border-t sm:border border-black/10 shadow-2xl overflow-hidden"
          >
            {/* Mobile Drag Handle Bar */}
            <div className="sm:hidden pt-3 pb-2 flex justify-center bg-white shrink-0">
              <span className="w-10 h-1 rounded-full bg-black/20" aria-hidden="true" />
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 h-11 w-11 sm:h-9 sm:w-9 rounded-full bg-white/95 hover:bg-[#F5F5F5] text-[#0A0A0A] inline-flex items-center justify-center border border-black/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-6 relative h-56 sm:h-72 md:h-auto md:min-h-[440px] bg-[#C4C5C8] shrink-0">
              {/* Same sizes as the catalog card, so the cached image is reused instantly. */}
              <SafeImage
                src={product.image}
                alt={product.imageAlt}
                title={product.name}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                className="object-contain"
              />
            </div>

            <div className="md:col-span-6 flex flex-col flex-1 overflow-hidden">
              <div className="flex-1 overflow-y-auto p-5 sm:p-8">
                <p className="text-xs text-[#666666] mb-1.5">
                  {product.categoryLabel} · {product.volumeLabel}
                </p>
                <h3
                  id="quick-view-title"
                  className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A] leading-tight mb-1.5"
                >
                  {product.name}
                </h3>
                <p className="text-xs text-[#666666] mb-4">{product.availability}</p>

                <div className="flex items-baseline gap-3 pb-4 mb-4 border-b border-black/10">
                  <span className="font-mono text-2xl font-medium text-[#0A0A0A] tabular-nums">
                    ₹{product.priceInr}
                  </span>
                  <span className="font-mono text-xs text-[#666666] tabular-nums">
                    {product.unitNote} · {product.packDescription}
                  </span>
                </div>

                <p className="text-sm leading-[1.65] text-[#52525B] mb-5">
                  {product.description}
                </p>

                <ul className="space-y-2.5 mb-5">
                  {product.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-xs text-[#0A0A0A]">
                      <Check
                        className="w-3.5 h-3.5 text-[#0A0A0A] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-2 gap-4 py-3.5 border-y border-black/10 text-xs">
                  <div>
                    <span className="text-[#666666] block">Mineral TDS</span>
                    <span className="font-mono text-[#0A0A0A] font-medium tabular-nums">
                      {product.tdsRange}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#666666] block">Balanced pH</span>
                    <span className="font-mono text-[#0A0A0A] font-medium tabular-nums">
                      {product.phLevel}
                    </span>
                  </div>
                </div>

                <div className="pt-3.5 text-xs">
                  <span className="text-[#666666] block mb-0.5">Ideal For</span>
                  <span className="text-[#0A0A0A] font-medium">{product.idealFor}</span>
                </div>
              </div>

              {/* Clean Informational Footer Strip */}
              <div className="px-5 py-4 sm:px-8 sm:py-5 border-t border-black/10 bg-[#FAFAFA] pb-[max(1rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-4 shrink-0">
                <p className="font-mono text-[11px] text-[#737373] leading-snug">
                  Savidhare Minerals · Solapur Road, Vijayapura
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 px-5 text-xs font-medium text-white bg-[#0A0A0A] hover:bg-[#262626] active:scale-[0.98] rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
