import { Beaker, Filter, Gauge, Lock, ShieldCheck, TestTube, Waves } from 'lucide-react';

const STAGES = [
  { title: 'Source Testing', detail: 'Groundwater screened at the intake.', icon: TestTube },
  { title: 'Sand Filtration', detail: 'Turbidity and silt removed.', icon: Filter },
  { title: 'Carbon Polish', detail: 'Odour and residual chlorine stripped.', icon: Waves },
  { title: 'Micron RO', detail: 'Excess groundwater hardness reduced.', icon: Gauge },
  { title: 'Mineral Touch', detail: 'Calcium and magnesium restored.', icon: Beaker },
  { title: 'UV & Ozone', detail: 'Sterilized without chemical residue.', icon: ShieldCheck },
  { title: 'Tamper Seal', detail: 'Batch-coded and capped without hand contact.', icon: Lock },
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.035em] max-w-[18ch]">
              Seven stages. Tested every hour.
            </h2>
            <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-white/15 pt-8">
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

          <ul className="lg:col-span-7 border-t border-white/15">
            {STAGES.map(({ title, detail, icon: Icon }) => (
              <li
                key={title}
                className="py-5 flex items-start gap-5 border-b border-white/10"
              >
                <Icon className="w-5 h-5 shrink-0 stroke-[1.5] text-white" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-medium">{title}</h3>
                  <p className="mt-1 text-xs text-white/50">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
