import Image from "next/image";
import type { SitePhoto } from "@/data/photos";

/**
 * A real photo. Adds the "Representative image" label when the photo is not of this business.
 * `priority` is only for the first image on screen (eager, high fetch priority); the rest lazy-load.
 * `aspect` crops to a fixed ratio (e.g. "aspect-[4/3]") so photos in a row line up.
 */
export function Photo({
  photo,
  priority = false,
  sizes = "(min-width: 768px) 50vw, 100vw",
  aspect,
}: {
  photo: SitePhoto;
  priority?: boolean;
  sizes?: string;
  aspect?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl">
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className={`h-auto w-full object-cover ${aspect ?? ""}`}
      />
      {photo.representative && (
        <span className="absolute bottom-2 left-2 rounded bg-black/75 px-2 py-0.5 text-xs font-medium text-white">
          Representative image
        </span>
      )}
    </div>
  );
}
