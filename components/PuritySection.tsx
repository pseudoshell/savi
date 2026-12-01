'use client';

import { useState } from 'react';
import { Beaker, Filter, ShieldCheck, Waves } from 'lucide-react';

type PurityView = 'minerals' | 'process';

const MINERALS = [
  { value: '7.4', unit: 'pH', label: 'Balanced neutral' },
  { value: '85', unit: 'mg/L', label: 'Mineral TDS' },
  { value: '0.0', unit: 'mg/L', label: 'Residual chlorine' },
  { value: '0', unit: 'CFU', label: 'Microbial count' },
];

const PROCESS = [
  { title: 'Sand & Carbon', detail: 'Strips turbidity, silt and odour.', icon: Filter },
  { title: 'Micron RO', detail: 'Removes excess groundwater hardness.', icon: Waves },
  { title: 'Mineral Touch', detail: 'Restores calcium and magnesium.', icon: Beaker },
  { title: 'UV & Ozone Seal', detail: 'Sterilized and capped with zero hand contact.', icon: ShieldCheck },
];

export default function PuritySection() {
  const [view, setView] = useState<PurityView>('minerals');

  return (
    <section id="purity" className="bg-[#0A0A0A] text-white py-20 sm:py-32">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="label text-white/45">Hourly lab verification · IS 14543</p>
            <h2 className="display text-[clamp(2.6rem,7vw,6.5rem)] mt-5 max-w-[14ch]">
              Seven stages.
              <br />
              <span className="text-white/35">Tested every hour.</span>
            </h2>
          </div>
          <div className="flex gap-1 rounded-full border border-white/15 p-1 self-start lg:self-auto">
            {(['minerals', 'process'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setView(tab)}
                className={`h-10 px-5 rounded-full label transition-colors ${
                  view === tab ? 'bg-white text-[#0A0A0A]' : 'text-white/60 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 sm:mt-20">
          {view === 'minerals' ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {MINERALS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[22px] border border-white/10 bg-white/[0.03] p-5 sm:p-7"
                >
                  <p className="label text-white/40">{item.label}</p>
                  <p className="mt-10 text-4xl sm:text-6xl font-medium tracking-[-0.06em] leading-none">
                    {item.value}
                    <span className="ml-2 text-sm text-white/40">{item.unit}</span>
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {PROCESS.map(({ title, detail, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-[22px] border border-white/10 bg-white/[0.03] p-5 sm:p-7"
                >
                  <Icon className="w-5 h-5 text-white/60 stroke-[1.5]" aria-hidden="true" />
                  <h3 className="mt-12 text-lg font-medium tracking-[-0.02em]">{title}</h3>
                  <p className="mt-2 text-sm text-white/50 leading-relaxed">{detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="label text-white/35 mt-8">
          Calcium 18 mg/L · Magnesium 7 mg/L · FSSAI licensed · Solapur Road lab
        </p>
      </div>
    </section>
  );
}
