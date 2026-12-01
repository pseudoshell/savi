import { ArrowUpRight } from 'lucide-react';

export default function ClosingSection() {
  return (
    <section className="bg-white border-t border-black/[0.08] py-24 sm:py-36">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs text-[#737373]">Direct from the plant</p>
            <h2 className="mt-6 text-3xl sm:text-5xl font-medium tracking-[-0.04em] leading-[1.05] max-w-[18ch]">
              Water for your home, office or event.
            </h2>
          </div>
          <div className="lg:col-span-4 flex flex-col items-start gap-6">
            <p className="text-sm leading-relaxed text-[#737373] max-w-[34ch]">
              Same-day 20L refills, retail cases and scheduled event delivery
              across Vijayapura.
            </p>
            <a
              href="#range"
              className="h-12 px-6 inline-flex items-center gap-2.5 rounded-full bg-[#0A0A0A] text-white text-sm font-medium hover:bg-[#333333] active:scale-[0.97] transition-all"
            >
              Explore the range
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
