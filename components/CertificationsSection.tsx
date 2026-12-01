import {
  BadgeCheck,
  Droplets,
  FlaskConical,
  Lock,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';

const CERTIFICATIONS = [
  {
    icon: ShieldCheck,
    title: 'BIS · IS 14543',
    caption: 'Packaged drinking water standard',
  },
  {
    icon: BadgeCheck,
    title: 'FSSAI Licensed',
    caption: 'Licensed bottling facility',
  },
  {
    icon: FlaskConical,
    title: 'Hourly Lab Testing',
    caption: 'Every batch cleared before dispatch',
  },
  {
    icon: Droplets,
    title: 'RO & Ozone',
    caption: 'Seven-stage purification process',
  },
  {
    icon: Lock,
    title: 'Tamper-Evident Seal',
    caption: 'Batch code stamped at source',
  },
  {
    icon: PackageCheck,
    title: 'Touch-Free Filling',
    caption: 'Zero manual contact at capping',
  },
];

export default function CertificationsSection() {
  return (
    <section className="bg-[#F5F5F5] border-t border-black/[0.08] py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-8 pb-10 sm:pb-14 border-b border-black/10">
          <div>
            <p className="text-xs font-medium text-[#737373] mb-2.5 sm:mb-3">
              Quality &amp; Compliance · Solapur Road Lab
            </p>
            <h2 className="font-medium text-2xl sm:text-5xl leading-[1.05] tracking-[-0.04em] text-[#0A0A0A]">
              Certified at every step.
            </h2>
          </div>
          <p className="font-mono text-[11px] text-[#737373] tabular-nums whitespace-nowrap">
            IS 14543 · FSSAI
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-black/10 border border-t-0 border-black/10">
          {CERTIFICATIONS.map(({ icon: Icon, title, caption }) => (
            <div key={title} className="bg-[#F5F5F5] p-5 sm:p-6">
              <Icon
                className="w-5 h-5 text-[#0A0A0A] stroke-[1.5]"
                aria-hidden="true"
              />
              <h3 className="mt-6 text-sm sm:text-base font-medium tracking-[-0.02em] text-[#0A0A0A]">
                {title}
              </h3>
              <p className="mt-1.5 text-xs leading-[1.65] text-[#737373]">
                {caption}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-6 pt-5 border-t border-black/10 font-mono text-[11px] text-[#737373] tabular-nums leading-relaxed">
          Every batch verified hourly at our Solapur Road lab before dispatch.
        </p>
      </div>
    </section>
  );
}
