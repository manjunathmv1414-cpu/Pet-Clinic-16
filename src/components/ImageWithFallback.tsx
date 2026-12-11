import React, { useState } from 'react';
import { BrandMark } from './VetIllustrations';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  fallbackTitle?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = 'w-full h-full object-cover',
  aspectClassName = '',
  fallbackTitle,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-aqua via-pistachio/50 to-porcelain text-midnight p-6 text-center ${aspectClassName}`}
        role="img"
        aria-label={alt}
      >
        <BrandMark className="w-10 h-10 mb-3 text-midnight/70" />
        <p className="text-sm font-medium text-ink/80 max-w-[220px]">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
