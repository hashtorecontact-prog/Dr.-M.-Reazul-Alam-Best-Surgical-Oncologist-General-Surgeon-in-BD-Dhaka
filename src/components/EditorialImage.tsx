import { useState } from 'react';
import { Stethoscope } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  titleFallback?: string;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  titleFallback,
  className = '',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F1EAF8] via-[#FAF9FC] to-[#E8DDF2] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Stethoscope className="h-8 w-8 text-[#7545A6] mb-2" aria-hidden="true" />
        {titleFallback && (
          <span className="text-xs font-medium text-[#48266D] line-clamp-2">
            {titleFallback}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
