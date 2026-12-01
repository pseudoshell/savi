'use client';

import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import type { SaviProduct } from '@/lib/savi-catalog';
import SafeImage from './SafeImage';

export default function ProductQuickViewModal({
  product,
  onClose,
}: {
  product: SaviProduct | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div onClick={onClose} className="modal-overlay absolute inset-0 bg-black/70" />

      <div className="modal-sheet relative z-10 w-full max-w-5xl max-h-[92dvh] flex flex-col md:grid md:grid-cols-12 overflow-hidden rounded-t-[28px] sm:rounded-[28px] bg-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-white/90 hover:bg-[#f4f3ef] transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="md:col-span-6 relative h-64 sm:h-80 md:h-auto md:min-h-[520px] bg-[#C4C5C8]">
          <SafeImage
            src={product.image}
            alt={product.imageAlt}
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            className="object-contain"
          />
        </div>

        <div className="md:col-span-6 flex flex-col min-h-0 overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 sm:p-9">
            <p className="label text-[#9a9a9a]">
              {product.categoryLabel} · {product.volumeLabel}
            </p>
            <h3
              id="quick-view-title"
              className="display text-3xl sm:text-4xl mt-4"
            >
              {product.name}
            </h3>
            <p className="mt-3 text-xs text-[#737373]">{product.availability}</p>

            <div className="mt-8 flex items-baseline gap-4 border-b border-black/10 pb-6">
              <span className="text-3xl font-medium tracking-[-0.05em]">
                ₹{product.priceInr}
              </span>
              <span className="label text-[#9a9a9a]">
                {product.unitNote} · {product.packDescription}
              </span>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#52525B]">
              {product.description}
            </p>

            <ul className="mt-6 space-y-3">
              {product.highlights.map((point) => (
                <li key={point} className="flex items-start gap-3 text-xs text-[#0A0A0A]">
                  <Check className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid grid-cols-2 gap-4 border-y border-black/10 py-5">
              <div>
                <p className="label text-[#9a9a9a]">Mineral TDS</p>
                <p className="mt-2 font-mono text-sm">{product.tdsRange}</p>
              </div>
              <div>
                <p className="label text-[#9a9a9a]">Balanced pH</p>
                <p className="mt-2 font-mono text-sm">{product.phLevel}</p>
              </div>
            </div>

            <div className="mt-5 text-xs">
              <p className="label text-[#9a9a9a]">Ideal for</p>
              <p className="mt-2 font-medium">{product.idealFor}</p>
            </div>
          </div>

          <div className="shrink-0 border-t border-black/10 bg-[#f4f3ef] px-6 sm:px-9 py-5 flex items-center justify-between gap-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <p className="label text-[#9a9a9a]">Savidhare Minerals · Solapur Road</p>
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-5 rounded-full bg-[#0A0A0A] text-white text-xs font-medium hover:bg-[#333333] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
