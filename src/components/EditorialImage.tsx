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
        className={`relative overflow-hidden rounded-[10px] border border-slate-200 bg-slate-100 dark:border-white/[0.08] dark:bg-[#141518] ${aspectClassName}`}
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
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center bg-slate-100 dark:bg-[#141518]">
            <BookOpen className="h-7 w-7 text-[#64748B] dark:text-[#5C616B]" strokeWidth={1.5} />
            <p className="max-w-xs text-xs font-medium text-[#475569] dark:text-[#8A8F98]">{alt}</p>
          </div>
        )}
      </div>
      {caption ? (
        <figcaption className="mt-2.5 text-xs text-[#64748B] dark:text-[#8A8F98]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
