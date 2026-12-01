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
            <p className="label text-[#737373]">(03) — Available formats</p>
            <h2 className="display text-[clamp(2.6rem,7vw,6.5rem)] mt-5">
              Our <span className="text-[#b5b5b5]">formats.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-1 rounded-full border border-black/10 p-1 self-start">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`h-9 px-4 rounded-full label transition-colors ${
                  filter === item.id
                    ? 'bg-[#0A0A0A] text-white'
                    : 'text-[#737373] hover:text-[#0A0A0A]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {products.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              className="group text-left rounded-[24px] border border-black/[0.06] bg-white overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#C4C5C8]">
                <SafeImage
                  src={product.image}
                  alt={product.imageAlt}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 label text-[#0A0A0A]">
                  {product.categoryLabel}
                </span>
                <span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white text-[#0A0A0A] transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <div className="p-5 sm:p-7">
                <div className="flex items-start justify-between gap-4">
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
                <p className="mt-5 text-sm text-[#737373] line-clamp-2">
                  {product.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
