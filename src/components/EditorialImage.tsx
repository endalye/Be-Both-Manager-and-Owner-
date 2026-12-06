import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClassName?: string;
}

export function EditorialImage({
  src,
  alt,
  caption,
  className = '',
  aspectClassName = 'aspect-video',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={className}>
      <div
        className={`relative overflow-hidden border border-[#DCE1E7] dark:border-[#27313D] bg-[#EEF1F4] dark:bg-[#181F27] ${aspectClassName}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-[#F1F3F5] to-[#E3E8EE] dark:from-[#181F27] dark:to-[#11161C]">
            <BookOpen className="h-7 w-7 text-[#5A6775] dark:text-[#8E9BA8]" strokeWidth={1.5} />
            <p className="max-w-xs text-xs font-medium text-[#5A6775] dark:text-[#8E9BA8]">{alt}</p>
          </div>
        )}
      </div>
      {caption ? (
        <figcaption className="mt-2 font-serif text-xs italic text-[#5A6775] dark:text-[#8E9BA8]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
