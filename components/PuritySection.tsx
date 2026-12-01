'use client';

import { useState } from 'react';
import { Beaker, Filter, ShieldCheck, Waves } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type PurityView = 'minerals' | 'process';

const MINERAL_NUMBERS = [
  { value: '7.4', unit: 'pH', label: 'Balanced Neutral' },
  { value: '85', unit: 'mg/L', label: 'Crisp Mineral TDS' },
  { value: '0.0', unit: 'mg/L', label: 'Residual Chlorine' },
  { value: '0', unit: 'CFU', label: 'Microbial Count' },
];

const PROCESS_STEPS = [
  {
    title: 'Sand & Carbon',
    detail: 'Strips turbidity, silt, and odour.',
    icon: Filter,
  },
  {
    title: 'Micron RO',
    detail: 'Removes excess Deccan groundwater hardness.',
    icon: Waves,
  },
  {
    title: 'Mineral Touch',
    detail: 'Restores 18 mg/L calcium & 7 mg/L magnesium.',
    icon: Beaker,
  },
  {
    title: 'UV & Ozone Seal',
    detail: 'Sterilized and capped with zero hand contact.',
    icon: ShieldCheck,
  },
];

export default function PuritySection() {
  const [view, setView] = useState<PurityView>('minerals');

  return (
    <section id="purity" className="py-16 sm:py-24 lg:py-36 bg-[#0A0A0A] text-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-8 pb-10 sm:pb-14 lg:pb-16 border-b border-white/12">
          <div>
            <p className="text-xs font-medium text-white/50 mb-3 sm:mb-4">
              Hourly Lab Verification · IS 14543
            </p>
            <h2 className="font-medium text-2xl sm:text-5xl leading-[1.06] tracking-[-0.035em] text-white text-balance">
              Seven stages. Tested every hour.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Purity specification view"
            className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 bg-white/[0.08] rounded-sm w-full sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === 'minerals'}
              onClick={() => setView('minerals')}
              className={`min-h-[44px] sm:min-h-[36px] px-4 text-xs font-medium rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'minerals'
                  ? 'bg-white text-[#0A0A0A]'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              Minerals
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'process'}
              onClick={() => setView('process')}
              className={`min-h-[44px] sm:min-h-[36px] px-4 text-xs font-medium rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'process'
                  ? 'bg-white text-[#0A0A0A]'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              Process
            </button>
          </div>
        </div>

        <div className="min-h-[220px] pt-10 sm:pt-12 lg:pt-16">
          <AnimatePresence mode="wait">
            {view === 'minerals' ? (
              <motion.div
                key="minerals"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 sm:gap-y-12 gap-x-5 sm:gap-x-8">
                  {MINERAL_NUMBERS.map((item) => (
                    <div key={item.label}>
                      <p className="font-mono text-3xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.04em] text-white tabular-nums whitespace-nowrap">
                        {item.value}
                        <span className="text-xs sm:text-base text-white/45 ml-1">
                          {item.unit}
                        </span>
                      </p>
                      <p className="text-xs text-white/60 mt-2 sm:mt-3">{item.label}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-10 sm:mt-14 pt-6 border-t border-white/10 font-mono text-[11px] sm:text-xs text-white/50 tabular-nums leading-relaxed">
                  Calcium 18 mg/L · Magnesium 7 mg/L · FSSAI Licensed · Solapur Road Lab
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="process"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
              >
                {PROCESS_STEPS.map(({ title, detail, icon: Icon }) => (
                  <div
                    key={title}
                    className="pt-4 sm:pt-5 border-t border-white/15"
                  >
                    <Icon
                      className="w-5 h-5 text-white/55 stroke-[1.5]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-6 text-base sm:text-lg font-medium tracking-[-0.02em] text-white mb-1.5">
                      {title}
                    </h3>
                    <p className="text-sm text-white/60 leading-relaxed">
                      {detail}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
