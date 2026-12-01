import {
  BadgeCheck,
  Droplets,
  FlaskConical,
  Lock,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';

const ITEMS = [
  { icon: ShieldCheck, title: 'BIS · IS 14543', caption: 'Packaged drinking water standard' },
  { icon: BadgeCheck, title: 'FSSAI Licensed', caption: 'Licensed bottling facility' },
  { icon: FlaskConical, title: 'Hourly Lab Testing', caption: 'Every batch cleared before dispatch' },
  { icon: Droplets, title: 'RO & Ozone', caption: 'Seven-stage purification process' },
  { icon: Lock, title: 'Tamper-Evident Seal', caption: 'Batch code stamped at source' },
  { icon: PackageCheck, title: 'Touch-Free Filling', caption: 'Zero manual contact at capping' },
];

export default function CertificationsSection() {
  return (
    <section className="bg-white py-24 sm:py-36 border-t border-black/[0.08]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.035em] max-w-[18ch] leading-[1.1]">
              Certified at
              <br />
              <span className="text-[#b5b5b5]">every step.</span>
            </h2>
          </div>
        </div>

        <div className="mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 border-t border-black/10 pt-10">
          {ITEMS.map(({ icon: Icon, title, caption }) => (
            <div key={title}>
              <Icon className="w-5 h-5 text-[#0A0A0A] stroke-[1.5]" aria-hidden="true" />
              <h3 className="mt-7 text-base font-medium tracking-[-0.02em]">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#737373]">{caption}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
