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
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.035em]">
            Certified at every step.
          </h2>
          <p className="text-xs text-[#9a9a9a]">IS 14543 · FSSAI</p>
        </div>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t border-black/10 divide-x divide-black/10">
          {ITEMS.map(({ icon: Icon, title, caption }) => (
            <div key={title} className="px-5 py-8 first:pl-0 last:pr-0">
              <Icon className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
              <h3 className="mt-8 text-sm font-medium leading-snug">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#737373]">{caption}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
