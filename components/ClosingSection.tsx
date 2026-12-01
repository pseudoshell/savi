import { ArrowUpRight } from 'lucide-react';

export default function ClosingSection() {
  return (
    <section className="bg-white border-t border-black/[0.08] py-24 sm:py-36">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-medium tracking-[-0.05em] leading-[1.05] max-w-[20ch]">
            Water for your home, office or event.
          </h2>
          <a
            href="#range"
            className="group inline-flex items-center gap-4 self-start lg:self-auto lg:pb-2"
          >
            <span className="text-sm font-medium">Explore the range</span>
            <span className="grid h-12 w-12 place-items-center rounded-full border border-black/20 group-hover:bg-[#0A0A0A] group-hover:text-white transition-colors">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        </div>
        <p className="mt-16 border-t border-black/10 pt-6 text-sm text-[#737373] max-w-[54ch] leading-relaxed">
          Same-day 20L refills, retail cases and scheduled event delivery across
          Vijayapura.
        </p>
      </div>
    </section>
  );
}
