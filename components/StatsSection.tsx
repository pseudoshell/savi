import { Droplets, MapPin, ShieldCheck, Truck } from 'lucide-react';

const STATS = [
  { value: '2004', label: 'Bottling since', note: 'Savidhare Minerals', icon: ShieldCheck },
  { value: '20L', label: 'Daily refill', note: 'Returnable dispenser can', icon: Droplets },
  { value: '85', label: 'mg/L TDS', note: 'Balanced at 7.4 pH', icon: Droplets },
  { value: '07', label: 'Local routes', note: 'Across Vijayapura', icon: MapPin },
];

export default function StatsSection() {
  return (
    <section className="bg-[#f4f3ef] py-16 sm:py-24">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <p className="label text-[#737373]">Built on method. Powered by purity.</p>
          <p className="label text-[#9a9a9a] hidden sm:block">Solapur Road · Vijayapura</p>
        </div>
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {STATS.map(({ value, label, note, icon: Icon }) => (
            <div
              key={label}
              className="rounded-[22px] border border-black/[0.06] bg-white p-5 sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="label text-[#9a9a9a]">{label}</span>
                <Icon className="w-4 h-4 text-[#737373] stroke-[1.5]" aria-hidden="true" />
              </div>
              <p className="mt-8 sm:mt-12 text-4xl sm:text-6xl font-medium tracking-[-0.06em] leading-none">
                {value}
              </p>
              <p className="mt-3 text-xs text-[#737373]">{note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
