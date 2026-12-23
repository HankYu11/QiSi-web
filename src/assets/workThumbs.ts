// One screen per project for the work cards.
import ftgThumb from "./ftg/web-home-hero.png";
import courtThumb from "./court/admin-schedule.png";
import scrapThumb from "./scrap/schedule.png";
import shopThumb from "./shop/storefront.png";
import laundryThumb from "./wash/board.jpg";

export const workThumbs: Record<string, ImageMetadata> = {
  freshtogo: ftgThumb,
  "wawa-house": shopThumb,
  "court-booking": courtThumb,
  "scrap-cars": scrapThumb,
  "laundry-counter": laundryThumb,
};
