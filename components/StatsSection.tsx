const FACTS = [
  { value: '2004', label: 'Bottling since' },
  { value: '20L', label: 'Daily refill' },
  { value: '85', label: 'mg/L TDS' },
  { value: '07', label: 'Local routes' },
];

export default function StatsSection() {
  return (
    <section className="bg-[#f4f3ef] py-16 sm:py-24">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <p className="label text-[#737373]">Built on method. Powered by purity.</p>
        <p className="display text-[clamp(2rem,5vw,4.5rem)] mt-6 max-w-[24ch]">
          Two decades of getting water right.
        </p>
        <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 border-t border-black/10 pt-8">
          {FACTS.map((fact) => (
            <div key={fact.label}>
              <p className="text-4xl sm:text-6xl font-medium tracking-[-0.06em] leading-none">
                {fact.value}
              </p>
              <p className="label text-[#737373] mt-4">{fact.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
