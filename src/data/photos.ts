export type SitePhoto = {
  /** Path in /public, e.g. "/photos/shop-front.jpg". */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** true when the picture is not a real photo of this business. Shows a "Representative image" label. */
  representative?: boolean;
};

/**
 * Real photos of the business. While a value is null, that photo slot is not
 * rendered at all (no grey box), so the page stays short on phones.
 * No stock or AI images. Vehicle photos live in src/data/vehicles.ts.
 * hero: only a photo that shows several of the business's own vehicles together.
 * shopFront: the shop front with its board.
 */
export const PHOTOS: { hero: SitePhoto | null; shopFront: SitePhoto | null } = {
  hero: null,
  shopFront: null,
};
