'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  SAVI_PRODUCTS,
  type ProductCategory,
  type SaviProduct,
} from '@/lib/savi-catalog';
import SafeImage from './SafeImage';

interface CollectionSectionProps {
  onSelectProduct: (product: SaviProduct) => void;
}

const FILTER_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'cans', label: '20L Can' },
  { id: 'bottles', label: 'Cases' },
  { id: 'events', label: 'Events' },
];

export default function CollectionSection({
  onSelectProduct,
}: CollectionSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProductCategory>('all');

  const visibleProducts =
    activeFilter === 'all'
      ? SAVI_PRODUCTS
      : SAVI_PRODUCTS.filter((item) => item.category === activeFilter);

  return (
    <section id="formats" className="py-16 sm:py-24 lg:py-36 bg-white text-[#0A0A0A]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-12 lg:mb-16">
          <div>
            <p className="text-xs font-medium text-[#737373] mb-2.5">
              Available Formats &amp; Pricing
            </p>
            <h2 className="font-medium text-2xl sm:text-5xl leading-[1.05] tracking-[-0.04em] text-[#0A0A0A]">
              Product catalog.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter water formats"
            className="grid grid-cols-4 sm:inline-flex items-center gap-1 p-1 bg-[#F5F5F5] rounded-sm w-full sm:w-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[44px] sm:min-h-[34px] px-2.5 sm:px-3.5 text-xs font-medium rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0A0A0A] text-white'
                      : 'text-[#737373] hover:text-[#0A0A0A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2x2 Product Catalog — Click Any Product for Specs & Pricing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12 sm:gap-y-14">
          {visibleProducts.map((product) => (
            <article key={product.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                aria-label={`View details for ${product.name}`}
                className="flex flex-col text-left w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
              >
                <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-[#C4C5C8] mb-3.5 sm:mb-4">
                  <SafeImage
                    src={product.image}
                    alt={product.imageAlt}
                    title={product.name}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="pt-3 border-t border-black/10 flex items-center justify-between gap-3 sm:gap-4 w-full">
                  <div className="min-w-0">
                    <h3 className="text-[15px] sm:text-base font-medium tracking-[-0.02em] text-[#0A0A0A] group-hover:opacity-65 transition-opacity truncate">
                      {product.name}
                    </h3>
                    <p className="font-mono text-xs text-[#737373] tabular-nums mt-0.5 truncate">
                      {product.volumeLabel} · {product.unitNote}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                    <span className="font-mono text-sm sm:text-base font-medium text-[#0A0A0A] tabular-nums">
                      ₹{product.priceInr}
                    </span>

                    <span className="min-h-[38px] sm:min-h-[34px] px-3 inline-flex items-center gap-1 text-xs font-medium text-[#0A0A0A] bg-[#F5F5F5] group-hover:bg-[#0A0A0A] group-hover:text-white rounded-full transition-colors whitespace-nowrap shrink-0">
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
