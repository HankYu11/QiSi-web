// One screen per project for the work cards: for the case studies, the image imdong.dev's own card shows.
import ftgThumb from "./ftg/web-home-hero.png";
import courtThumb from "./court/web.jpg";
import scrapThumb from "./scrap/thumb.jpg";
import shopThumb from "./shop/thumb.jpg";
import laundryThumb from "./wash/web.jpg";

export const workThumbs: Record<string, ImageMetadata> = {
  freshtogo: ftgThumb,
  "wawa-house": shopThumb,
  "court-booking": courtThumb,
  "scrap-cars": scrapThumb,
  "laundry-counter": laundryThumb,
};
