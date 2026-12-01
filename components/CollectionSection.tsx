'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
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
    <section id="formats" className="bg-white py-20 sm:py-32">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="label text-[#737373]">Available formats</p>
            <h2 className="display text-[clamp(2.6rem,7vw,6.5rem)] mt-5">
              Our <span className="text-[#b5b5b5]">formats.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-1 self-start">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`h-9 px-4 rounded-full label transition-colors ${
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

        <div className="mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14 border-t border-black/10 pt-10">
          {products.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-lg bg-[#C4C5C8]">
                <SafeImage
                  src={product.image}
                  alt={product.imageAlt}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-6 flex items-start justify-between gap-5">
                <div>
                  <h3 className="text-lg sm:text-xl font-medium tracking-[-0.03em]">
                    {product.name}
                  </h3>
                  <p className="label text-[#9a9a9a] mt-2">
                    {product.volumeLabel} · {product.unitNote}
                  </p>
                </div>
                <span className="text-xl font-medium tracking-[-0.04em] shrink-0">
                  ₹{product.priceInr}
                </span>
              </div>
              <p className="mt-4 text-sm text-[#737373] max-w-[52ch]">
                {product.description}
              </p>
              <p className="label text-[#0A0A0A] mt-5 inline-flex items-center gap-1.5">
                View details
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
