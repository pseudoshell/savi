import { Beaker, Filter, ShieldCheck, Waves } from 'lucide-react';

const PROCESS = [
  { title: 'Sand & Carbon', detail: 'Strips turbidity, silt and odour.', icon: Filter },
  { title: 'Micron RO', detail: 'Removes excess groundwater hardness.', icon: Waves },
  { title: 'Mineral Touch', detail: 'Restores calcium and magnesium.', icon: Beaker },
  { title: 'UV & Ozone Seal', detail: 'Sterilized and capped without hand contact.', icon: ShieldCheck },
];

const MINERALS = [
  { value: '7.4', unit: 'pH', label: 'Balanced neutral' },
  { value: '85', unit: 'mg/L', label: 'Mineral TDS' },
  { value: '0.0', unit: 'mg/L', label: 'Residual chlorine' },
  { value: '0', unit: 'CFU', label: 'Microbial count' },
];

export default function PuritySection() {
  return (
    <section id="purity" className="bg-[#0A0A0A] text-white py-24 sm:py-36">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.035em] max-w-[20ch]">
          Seven stages. Tested every hour.
        </h2>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 border-t border-white/15 pt-10">
          {PROCESS.map(({ title, detail, icon: Icon }) => (
            <div key={title}>
              <Icon className="w-5 h-5 stroke-[1.5] text-white" aria-hidden="true" />
              <h3 className="mt-6 text-sm font-medium">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/50">{detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 border-t border-white/15 pt-10">
          {MINERALS.map((item) => (
            <div key={item.label}>
              <p className="text-xs text-white/50">{item.label}</p>
              <p className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.05em] leading-none">
                {item.value}
                <span className="ml-2 text-xs text-white/40">{item.unit}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
