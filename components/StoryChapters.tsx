import { BRAND_IMAGES } from '@/lib/savi-catalog';
import SafeImage from './SafeImage';

const MOMENTS = [
  {
    image: BRAND_IMAGES.pureStory,
    alt: 'Pure. On top. Savi bottle surrounded by water splashes',
    caption: 'Sweet in Kannada. Light on the palate.',
  },
  {
    image: BRAND_IMAGES.deccanStory,
    alt: 'Pure. Anywhere. Savi 20L can in desert dunes',
    caption: 'Built for Vijayapura’s 42°C summers.',
  },
  {
    image: BRAND_IMAGES.homeStory,
    alt: 'Safe for the whole family. A family sharing Savi water',
    caption: 'From morning refills to family tables.',
  },
];

export default function StoryChapters() {
  return (
    <section id="story" className="bg-white py-24 sm:py-36">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-3">
            <p className="text-sm leading-relaxed text-[#737373] max-w-[28ch]">
              Two decades of pouring pure water for one city.
            </p>
          </div>
          <h2 className="lg:col-span-9 text-[clamp(2.4rem,5.5vw,5rem)] font-medium tracking-[-0.05em] leading-[1.08]">
            Twenty years of pouring pure water{' '}
            <span className="text-[#b5b5b5]">for one city.</span>
          </h2>
        </div>

        <div className="mt-16 sm:mt-24 grid grid-cols-2 lg:grid-cols-3 gap-1 sm:gap-2">
          {MOMENTS.map((moment) => (
            <figure key={moment.caption}>
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f4f3ef]">
                <SafeImage
                  src={moment.image}
                  alt={moment.alt}
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4 text-xs leading-relaxed text-[#737373]">
                {moment.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
