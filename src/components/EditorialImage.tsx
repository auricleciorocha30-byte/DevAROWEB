import { useState } from "react";
import { ImageOff } from "lucide-react";

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
  fallbackLabel?: string;
}

export function EditorialImage({
  src,
  alt,
  className = "",
  caption,
  fallbackLabel,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="w-full h-full flex flex-col">
      <div className={`relative overflow-hidden rounded-lg bg-[#EAECEF] ${className}`}>
        {failed ? (
          <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center gap-2 text-[#64748B] px-6 text-center">
            <ImageOff size={20} strokeWidth={1.5} />
            <span className="text-sm font-medium">{fallbackLabel || alt}</span>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs text-[#64748B] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
