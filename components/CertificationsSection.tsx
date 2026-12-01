import {
  BadgeCheck,
  Droplets,
  FlaskConical,
  Lock,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';

const CERTIFICATIONS = [
  { icon: ShieldCheck, title: 'BIS · IS 14543', caption: 'Packaged drinking water standard' },
  { icon: BadgeCheck, title: 'FSSAI Licensed', caption: 'Licensed bottling facility' },
  { icon: FlaskConical, title: 'Hourly Lab Testing', caption: 'Every batch cleared before dispatch' },
  { icon: Droplets, title: 'RO & Ozone', caption: 'Seven-stage purification process' },
  { icon: Lock, title: 'Tamper-Evident Seal', caption: 'Batch code stamped at source' },
  { icon: PackageCheck, title: 'Touch-Free Filling', caption: 'Zero manual contact at capping' },
];

export default function CertificationsSection() {
  return (
    <section className="bg-[#f4f3ef] py-16 sm:py-24">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="label text-[#737373]">(02) — Quality &amp; compliance</p>
            <h2 className="display text-[clamp(2.6rem,7vw,6rem)] mt-5 max-w-[14ch]">
              Certified at
              <br />
              <span className="text-[#b5b5b5]">every step.</span>
            </h2>
          </div>
          <p className="label text-[#9a9a9a]">IS 14543 · FSSAI · Solapur Road lab</p>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {CERTIFICATIONS.map(({ icon: Icon, title, caption }) => (
            <div
              key={title}
              className="rounded-[22px] border border-black/[0.06] bg-white p-5 sm:p-7"
            >
              <Icon className="w-5 h-5 text-[#0A0A0A] stroke-[1.5]" aria-hidden="true" />
              <h3 className="mt-10 text-base sm:text-lg font-medium tracking-[-0.02em]">
                {title}
              </h3>
              <p className="mt-2 text-xs text-[#737373] leading-relaxed">{caption}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
