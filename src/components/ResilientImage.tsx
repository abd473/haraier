import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  containerClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  title,
  className = '',
  containerClassName = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFECE6] text-[#5C5852] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="w-8 h-8 mb-3 text-[#9A7B4F] opacity-70"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          aria-hidden="true"
        >
          <path d="M12 3C9.5 6 7 9.5 7 14a5 5 0 0 0 10 0c0-4.5-2.5-8-5-11Z" />
          <path d="M12 19v2" />
        </svg>
        <span className="font-display text-base text-[#171615]">{title || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
