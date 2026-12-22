type Props = {
  /** Describes what the real photo will show. Used as the accessible label. */
  alt: string;
  /** Tailwind aspect class, e.g. "aspect-[4/3]". */
  aspect?: string;
  /**
   * Set true when this slot will hold an image that is not a real photo of
   * this business (e.g. a manufacturer photo). Shows a "Representative image" label.
   */
  representative?: boolean;
  className?: string;
};

/** Grey box shown until a real photo is supplied. No stock or AI images. */
export function PlaceholderImage({ alt, aspect = "aspect-[4/3]", representative = false, className = "" }: Props) {
  return (
    <div
      role="img"
      aria-label={`${alt} (photo coming soon)`}
      className={`relative flex ${aspect} w-full items-center justify-center overflow-hidden rounded-xl border border-gray-300 bg-gray-200 ${className}`}
    >
      <span className="px-4 text-center text-sm font-medium text-gray-700">Photo coming soon</span>
      {representative && (
        <span className="absolute bottom-2 left-2 rounded bg-black/75 px-2 py-0.5 text-xs font-medium text-white">
          Representative image
        </span>
      )}
    </div>
  );
}
