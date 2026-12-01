'use client';

import { useState } from 'react';
import {
  SAVI_PRODUCTS,
  type ProductCategory,
  type SaviProduct,
} from '@/lib/savi-catalog';
import SafeImage from './SafeImage';

const FILTERS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'cans', label: '20L Can' },
  { id: 'bottles', label: 'Cases' },
  { id: 'events', label: 'Events' },
];

export default function CollectionSection({
  onSelectProduct,
}: {
  onSelectProduct: (product: SaviProduct) => void;
}) {
  const [filter, setFilter] = useState<ProductCategory>('all');
  const products =
    filter === 'all'
      ? SAVI_PRODUCTS
      : SAVI_PRODUCTS.filter((product) => product.category === filter);

  return (
    <section id="formats" className="bg-white py-24 sm:py-36">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <h2 className="text-[clamp(2.4rem,5.5vw,5rem)] font-medium tracking-[-0.05em] leading-[1.08]">
            Our <span className="text-[#b5b5b5]">formats.</span>
          </h2>
          <div className="flex flex-wrap gap-1 self-start">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`h-9 px-4 rounded-full text-[10px] font-medium tracking-[0.14em] uppercase transition-colors ${
                  filter === item.id
                    ? 'bg-[#0A0A0A] text-white'
                    : 'border border-black/10 text-[#737373] hover:text-[#0A0A0A]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16 sm:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-1 sm:gap-2 border-t border-black/10 pt-8">
          {products.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#C4C5C8]">
                <SafeImage
                  src={product.image}
                  alt={product.imageAlt}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-medium leading-snug">{product.name}</h3>
                  <p className="text-[11px] text-[#9a9a9a] mt-1.5">
                    {product.volumeLabel}
                  </p>
                </div>
                <span className="text-sm font-medium shrink-0">₹{product.priceInr}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
