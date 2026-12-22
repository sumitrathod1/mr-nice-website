import Image from "next/image";
import type { SitePhoto } from "@/data/photos";

/** A real photo. Adds the "Representative image" label when the photo is not of this business. */
export function Photo({ photo, priority = false, sizes = "(min-width: 768px) 50vw, 100vw" }: { photo: SitePhoto; priority?: boolean; sizes?: string }) {
  return (
    <div className="relative overflow-hidden rounded-xl">
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        priority={priority}
        className="h-auto w-full object-cover"
      />
      {photo.representative && (
        <span className="absolute bottom-2 left-2 rounded bg-black/75 px-2 py-0.5 text-xs font-medium text-white">
          Representative image
        </span>
      )}
    </div>
  );
}
