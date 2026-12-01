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

export default function PuritySection() {
  return (
    <section id="purity" className="bg-[#0A0A0A] text-white py-24 sm:py-36">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.035em]">
          Seven stages. Tested every hour.
        </h2>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-14 border-t border-white/15 pt-10">
          {STAGES.map(({ title, detail, icon: Icon }) => (
            <div key={title}>
              <Icon className="w-5 h-5 stroke-[1.5] text-white" aria-hidden="true" />
              <h3 className="mt-6 text-sm font-medium">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/50">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
