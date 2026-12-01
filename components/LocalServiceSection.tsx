import { Building2, CalendarDays, Clock, Home, MapPin, Store } from 'lucide-react';
import { VIJAYAPURA_LOCALITIES } from '@/lib/savi-catalog';

const SUPPLY_CHANNELS = [
  {
    icon: Home,
    title: 'Home 20L Refills',
    rate: '₹70 / jar',
    detail: 'Daily doorstep exchange of sanitized returnable 20L dispenser cans across residential layouts.',
  },
  {
    icon: Building2,
    title: 'Offices & Clinics',
    rate: 'From ₹60 / jar',
    detail: 'Scheduled weekly 20L refills and 500ml boardroom cases for clinics, colleges, and workplaces.',
  },
  {
    icon: CalendarDays,
    title: 'Weddings & Mantapas',
    rate: '₹290 / 48-pack',
    detail: 'Timed morning and afternoon drops of 250ml and 500ml cartons directly to Vijayapura function halls.',
  },
  {
    icon: Store,
    title: 'Retail Stockists',
    rate: 'Plant-direct rates',
    detail: 'Freshly batched 1L, 500ml, and 250ml sealed cartons supplied straight from our Solapur Road plant.',
  },
];

export default function LocalServiceSection() {
  return (
    <section
      id="vijayapura"
      className="bg-white py-16 sm:py-24 lg:py-32 border-t border-black/[0.08]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-8 pb-10 sm:pb-14 border-b border-black/10">
          <div>
            <p className="text-xs font-medium text-[#737373] mb-2.5 sm:mb-3">
              Direct Fleet · Solapur Road Plant
            </p>
            <h2 className="font-medium text-2xl sm:text-5xl leading-[1.05] tracking-[-0.04em] text-[#0A0A0A]">
              Vijayapura, daily.
            </h2>
          </div>
          <p className="font-mono text-[11px] text-[#737373] tabular-nums whitespace-nowrap">
            07 AREAS · DAILY DISPATCH
          </p>
        </div>

        {/* Supply channels */}
        <div className="pt-10 sm:pt-12">
          <div className="flex items-baseline justify-between gap-4 mb-4">
            <p className="text-xs font-medium text-[#737373]">Supply channels</p>
            <span className="font-mono text-[11px] text-[#737373]">PLANT-DIRECT</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-black/10 border border-black/10">
            {SUPPLY_CHANNELS.map(({ icon: Icon, title, rate, detail }) => (
              <div key={title} className="bg-white p-5 sm:p-6">
                <Icon
                  className="w-5 h-5 text-[#0A0A0A] stroke-[1.5]"
                  aria-hidden="true"
                />
                <h3 className="mt-6 text-sm sm:text-base font-medium tracking-[-0.02em] text-[#0A0A0A]">
                  {title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#0A0A0A] tabular-nums">
                  {rate}
                </p>
                <p className="mt-2 text-xs leading-[1.65] text-[#737373]">
                  {detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery windows */}
        <div className="pt-12 sm:pt-16">
          <div className="flex items-baseline justify-between gap-4 mb-4">
            <p className="text-xs font-medium text-[#737373]">Delivery windows</p>
            <span className="font-mono text-[11px] text-[#737373]">
              07 LOCALITIES
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-black/10 border border-black/10">
            {VIJAYAPURA_LOCALITIES.map((area) => (
              <div
                key={area.name}
                className="bg-white p-4 sm:p-5 flex items-start justify-between gap-3"
              >
                <span className="flex items-start gap-2.5 min-w-0">
                  <MapPin
                    className="w-4 h-4 text-[#8A8A8A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-xs leading-relaxed text-[#0A0A0A]">
                    {area.name}
                  </span>
                </span>
                <span className="font-mono text-[10px] text-[#737373] tabular-nums whitespace-nowrap shrink-0">
                  {area.window}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-8 pt-5 border-t border-black/10 font-mono text-[11px] text-[#737373] tabular-nums leading-relaxed">
          Bottled fresh at Savidhare Minerals, Chalukya Nagar, Solapur Road
          (Opp. Government ITI College) and dispatched across the city every day.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#8A8A8A] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="block text-xs font-medium text-[#0A0A0A]">
                Bottling Plant
              </span>
              <span className="text-xs text-[#737373]">Chalukya Nagar, Vijayapura</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-[#8A8A8A] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="block text-xs font-medium text-[#0A0A0A]">
                Dispatch Hours
              </span>
              <span className="font-mono text-[11px] text-[#737373] tabular-nums">
                07:00 – 20:30 Daily
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <CalendarDays
              className="w-4 h-4 text-[#8A8A8A] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <span className="block text-xs font-medium text-[#0A0A0A]">
                Service
              </span>
              <span className="text-xs text-[#737373]">All Vijayapura wards</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
