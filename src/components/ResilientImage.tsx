import { useState, useEffect } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  id?: string;
}

export function ResilientImage({ src, alt, className = '', id }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-soft-cream via-warm-ivory to-soft-cream text-deep-cocoa p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-3xl text-hero-gold-ink mb-2" aria-hidden="true">
          bakery_dining
        </span>
        <span className="font-display italic text-base text-chocolate-brown max-w-[18ch] text-balance">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      id={id}
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
