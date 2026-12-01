const FACTS = [
  { value: '2004', label: 'Bottling since' },
  { value: '20L', label: 'Daily refill' },
  { value: '85', label: 'mg/L TDS' },
  { value: '07', label: 'Local routes' },
];

export default function StatsSection() {
  return (
    <section className="bg-white border-t border-black/[0.08]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-black/10">
          {FACTS.map((fact) => (
            <div key={fact.label} className="py-10 sm:py-12 lg:px-8 lg:first:pl-0">
              <p className="text-4xl sm:text-5xl font-medium tracking-[-0.06em] leading-none">
                {fact.value}
              </p>
              <p className="text-xs text-[#737373] mt-3">{fact.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
