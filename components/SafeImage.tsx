'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Droplets } from 'lucide-react';

interface SafeImageProps {
  src: string | StaticImageData;
  alt: string;
  title?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export default function SafeImage({
  src,
  alt,
  title,
  className = 'object-cover',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-[#F5F5F5] text-[#0A0A0A] p-6 text-center"
        role="img"
        aria-label={alt}
      >
        <Droplets className="w-7 h-7 mb-2.5 stroke-[1.5]" aria-hidden="true" />
        <span className="text-sm font-medium tracking-[0.08em]">
          {title || 'SAVI'}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
