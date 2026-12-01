import { MapPin, Clock, Truck } from 'lucide-react';
import { VIJAYAPURA_LOCALITIES } from '@/lib/savi-catalog';

const SUPPLY_CHANNELS = [
  {
    title: 'Home 20L Refills',
    rate: '₹70 / jar',
    detail: 'Daily doorstep exchange of sanitized returnable 20L dispenser cans across residential layouts.',
  },
  {
    title: 'Offices & Clinics',
    rate: 'From ₹60 / jar',
    detail: 'Scheduled weekly 20L refills and 500ml boardroom cases for clinics, colleges, and workplaces.',
  },
  {
    title: 'Weddings & Mantapas',
    rate: '₹290 / 48-pack',
    detail: 'Timed morning and afternoon drops of 250ml and 500ml cartons directly to Vijayapura function halls.',
  },
  {
    title: 'Retail Stockists',
    rate: 'Plant-direct rates',
    detail: 'Freshly batched 1L, 500ml, and 250ml sealed cartons supplied straight from our Solapur Road plant.',
  },
];

export default function LocalServiceSection() {
  return (
    <section
      id="vijayapura"
      className="py-16 sm:py-24 lg:py-36 bg-[#F5F5F5] text-[#0A0A0A] border-t border-black/[0.08]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-16 items-start">
          {/* Left Compact Vijayapura Fleet Summary */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#737373] mb-3 sm:mb-4">
              Direct Fleet · Solapur Road Plant
            </p>
            <h2 className="font-medium text-2xl sm:text-5xl leading-[1.05] tracking-[-0.04em] text-[#0A0A0A] mb-4 sm:mb-6">
              Vijayapura, daily.
            </h2>
            <p className="text-sm text-[#52525B] leading-relaxed mb-8 sm:mb-10 max-w-[40ch]">
              Bottled fresh at Savidhare Minerals, Chalukya Nagar, Solapur Road (Opp.
              Government ITI College) and distributed across the city every day.
            </p>

            <ul className="divide-y divide-black/10 border-t border-b border-black/10 text-xs">
              {VIJAYAPURA_LOCALITIES.map((area) => (
                <li
                  key={area.name}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <span className="text-[#0A0A0A] font-medium min-w-0 truncate">
                    {area.name}
                  </span>
                  <span className="font-mono text-[#737373] tabular-nums whitespace-nowrap shrink-0">
                    {area.window}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Informational Supply Directory (Catalog-Only, Zero Ordering Forms) */}
          <div className="lg:col-span-7 bg-white p-5 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-black/10">
              <h3 className="text-base sm:text-lg font-medium tracking-[-0.02em] text-[#0A0A0A]">
                Local Supply Channels
              </h3>
              <span className="font-mono text-xs text-[#737373] tabular-nums">
                Solapur Road · Direct
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-8">
              {SUPPLY_CHANNELS.map((channel) => (
                <div
                  key={channel.title}
                  className="pb-5 border-b border-black/[0.08] flex flex-col justify-between gap-2"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="text-sm font-medium text-[#0A0A0A]">
                      {channel.title}
                    </h4>
                    <span className="font-mono text-xs text-[#0A0A0A] tabular-nums shrink-0">
                      {channel.rate}
                    </span>
                  </div>
                  <p className="text-xs leading-[1.65] text-[#52525B]">
                    {channel.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0A0A0A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block font-medium text-[#0A0A0A]">Bottling Plant</span>
                  <span className="text-[#737373]">Chalukya Nagar, Vijayapura</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#0A0A0A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block font-medium text-[#0A0A0A]">Dispatch Hours</span>
                  <span className="font-mono text-[#737373] tabular-nums">07:00 – 20:30 Daily</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-[#0A0A0A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block font-medium text-[#0A0A0A]">Coverage</span>
                  <span className="text-[#737373]">All Vijayapura Wards</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
