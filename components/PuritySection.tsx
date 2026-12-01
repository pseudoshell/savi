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
    <section id="purity" className="relative bg-[#0A0A0A] text-white py-24 sm:py-36 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <div className="relative lg:col-span-5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-6 select-none text-[22rem] font-medium leading-none tracking-[-0.1em] text-white/[0.035] sm:text-[30rem]"
            >
              07
            </span>
            <div className="relative">
              <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-white/40">
                The process
              </p>
              <h2 className="mt-7 text-3xl sm:text-5xl font-medium tracking-[-0.045em] leading-[1.05]">
                Seven stages.
                <br />
                <span className="text-white/35">Tested every hour.</span>
              </h2>
              <p className="mt-7 text-sm leading-relaxed text-white/50 max-w-[38ch]">
                From the first source check to the final tamper seal, every drop
                passes through the same line at our Solapur Road plant.
              </p>

              <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-9 border-t border-white/15 pt-8">
                {MINERALS.map((item) => (
                  <div key={item.label}>
                    <p className="text-xs text-white/45">{item.label}</p>
                    <p className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.05em] leading-none">
                      {item.value}
                      <span className="ml-2 text-xs text-white/40">{item.unit}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute left-[11px] top-5 bottom-5 w-px bg-white/15"
            />
            <ul className="relative">
              {STAGES.map(({ title, detail, icon: Icon }) => (
                <li key={title} className="relative flex gap-6 py-5">
                  <span className="relative z-10 grid h-6 w-6 shrink-0 place-items-center border border-white/25 bg-[#0A0A0A]">
                    <Icon className="h-3 w-3 stroke-[1.5]" aria-hidden="true" />
                  </span>
                  <div className="pt-0.5">
                    <h3 className="text-sm font-medium">{title}</h3>
                    <p className="mt-1 text-xs text-white/45">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
