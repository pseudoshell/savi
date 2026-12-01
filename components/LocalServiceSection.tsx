import { Building2, CalendarDays, Clock, Home, MapPin, Store } from 'lucide-react';
import { VIJAYAPURA_LOCALITIES } from '@/lib/savi-catalog';

const CHANNELS = [
  { icon: Home, title: 'Home 20L Refills', rate: '₹70 / jar', detail: 'Daily doorstep exchange of sanitized returnable 20L dispenser cans.' },
  { icon: Building2, title: 'Offices & Clinics', rate: 'From ₹60 / jar', detail: 'Scheduled weekly refills and 500ml boardroom cases.' },
  { icon: CalendarDays, title: 'Weddings & Mantapas', rate: '₹290 / 48-pack', detail: 'Timed drops of 250ml and 500ml cartons to function halls.' },
  { icon: Store, title: 'Retail Stockists', rate: 'Plant-direct', detail: 'Freshly batched sealed cartons straight from our plant.' },
];

export default function LocalServiceSection() {
  return (
    <section id="vijayapura" className="bg-[#f4f3ef] py-20 sm:py-32">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="label text-[#737373]">(04) — Direct fleet</p>
            <h2 className="display text-[clamp(2.8rem,8vw,7rem)] mt-5">
              Vijayapura,
              <br />
              <span className="text-[#b5b5b5]">daily.</span>
            </h2>
            <p className="mt-8 text-sm leading-relaxed text-[#737373] max-w-[38ch]">
              Bottled fresh at Savidhare Minerals, Chalukya Nagar, Solapur Road
              and dispatched across the city every day.
            </p>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 label text-[#9a9a9a]">
              <span>07:00 – 20:30</span>
              <span>Mon – Sun</span>
              <span>All wards</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {CHANNELS.map(({ icon: Icon, title, rate, detail }) => (
              <div
                key={title}
                className="rounded-[22px] border border-black/[0.06] bg-white p-5 sm:p-7"
              >
                <div className="flex items-start justify-between gap-3">
                  <Icon className="w-5 h-5 text-[#0A0A0A] stroke-[1.5]" aria-hidden="true" />
                  <span className="label text-[#737373]">{rate}</span>
                </div>
                <h3 className="mt-10 text-base font-medium tracking-[-0.02em]">{title}</h3>
                <p className="mt-2 text-xs text-[#737373] leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {VIJAYAPURA_LOCALITIES.map((area, index) => (
            <div
              key={area.name}
              className="rounded-[22px] border border-black/[0.06] bg-white p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="label text-[#a3a3a3]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <MapPin className="w-4 h-4 text-[#737373]" aria-hidden="true" />
              </div>
              <p className="mt-8 text-sm font-medium leading-snug">{area.name}</p>
              <p className="label text-[#737373] mt-3">{area.window}</p>
            </div>
          ))}
        </div>

        <p className="label text-[#9a9a9a] mt-10 flex items-center gap-2">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          Chalukya Nagar, Solapur Road · Opp. Government ITI College · Vijayapura 586101
        </p>
      </div>
    </section>
  );
}
