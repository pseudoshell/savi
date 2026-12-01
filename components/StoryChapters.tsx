import { BRAND_IMAGES } from '@/lib/savi-catalog';
import SafeImage from './SafeImage';

const CHAPTERS = [
  {
    number: '(01)',
    label: 'The Name',
    image: BRAND_IMAGES.pureStory,
    alt: 'Pure. On top. Savi bottle with water splashes against a blue backdrop',
    caption: 'Savi means sweet in Kannada — water so light you taste purity, not minerals.',
    shape: 'aspect-[4/5]',
  },
  {
    number: '(02)',
    label: 'The Origin',
    image: BRAND_IMAGES.deccanStory,
    alt: 'Pure. Anywhere. Savi 20L can in sunlit desert dunes',
    caption: 'A closed-loop RO and ozonation plant on Solapur Road, since 2004.',
    shape: 'aspect-[4/5]',
  },
  {
    number: '(03)',
    label: 'The Freshness',
    image: BRAND_IMAGES.processStory,
    alt: 'Fresh water, right on your route. Savi billboard above a highway',
    caption: 'Never baked in distant warehouses — bottled and dispatched the same day.',
    shape: 'aspect-[16/9]',
  },
  {
    number: '(04)',
    label: 'The City',
    image: BRAND_IMAGES.homeStory,
    alt: 'Safe for the whole family. A family sharing Savi water at home',
    caption: 'From 7 AM refills to 2,000-guest weddings, our vans show up every day.',
    shape: 'aspect-[16/10]',
  },
];

export default function StoryChapters() {
  return (
    <section id="story" className="bg-white py-20 sm:py-32">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-3">
            <p className="label text-[#737373]">(01) — Our story</p>
            <p className="mt-6 text-sm leading-relaxed text-[#737373] max-w-[30ch]">
              Two decades of pouring pure water for one city. Vijayapura.
            </p>
          </div>
          <h2 className="lg:col-span-9 display text-[clamp(2.6rem,7vw,6.5rem)]">
            Twenty years of pouring pure water{' '}
            <span className="text-[#b5b5b5]">for one city.</span>
          </h2>
        </div>

        <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          {CHAPTERS.map((chapter, index) => (
            <figure
              key={chapter.number}
              className={
                index === 0
                  ? 'lg:col-span-7 lg:row-span-2'
                  : index === 1
                    ? 'lg:col-span-5 lg:mt-20'
                    : index === 2
                      ? 'lg:col-span-7'
                      : 'lg:col-span-5'
              }
            >
              <div
                className={`relative ${chapter.shape} w-full overflow-hidden rounded-[24px] bg-[#f4f3ef]`}
              >
                <SafeImage
                  src={chapter.image}
                  alt={chapter.alt}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 label text-[#0A0A0A]">
                  {chapter.number} {chapter.label}
                </span>
              </div>
              <figcaption className="mt-4 flex items-start justify-between gap-6">
                <p className="text-sm text-[#52525B] max-w-[46ch]">{chapter.caption}</p>
                <span className="label text-[#a3a3a3] shrink-0">{chapter.number}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
