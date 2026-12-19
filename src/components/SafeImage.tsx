import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#14141B] via-[#101016] to-[#0B0B10] border border-white/[0.08] p-6 text-center ${className}`}
      >
        <ImageOff className="h-6 w-6 text-zinc-500 mb-3" aria-hidden="true" />
        <p className="text-sm font-medium text-zinc-200">{fallbackTitle || alt}</p>
        {fallbackSubtitle ? (
          <p className="mt-1 text-xs text-zinc-400 max-w-xs">{fallbackSubtitle}</p>
        ) : null}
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
    />
  );
}
