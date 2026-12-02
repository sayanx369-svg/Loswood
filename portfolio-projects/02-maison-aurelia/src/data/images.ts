export const RESTAURANT_IMAGES = {
  hero: {
    src: "/images/hero-dining.jpg",
    alt: "Candlelit fine dining table at Maison Aurelia featuring a seared tenderloin medallion on dark stoneware, beeswax taper candle, and crystal stemware",
    width: 1376,
    height: 768,
  },
  atelier: {
    src: "/images/story-atelier.jpg",
    alt: "Fluted dark walnut paneling, hammered antique bronze wall sconce, and candlelit linen table setting in the Maison Aurelia dining room",
    width: 896,
    height: 1200,
  },
  scallops: {
    src: "/images/menu-starters-scallops.jpg",
    alt: "Three pan-seared sea scallops resting in golden citrus butter emulsion on dark stoneware",
    width: 1200,
    height: 896,
  },
  lamb: {
    src: "/images/menu-main-seabass.jpg",
    alt: "Pan-seared European main course with saffron citrus emulsion and crisp fennel garnish",
    width: 1000,
    height: 750,
  },
  wagyu: {
    src: "/images/menu-signature-wagyu.jpg",
    alt: "Signature seared tenderloin medallion finished with glossy reduction, crisp tuile, and micro-herbs",
    width: 1000,
    height: 750,
  },
  fondant: {
    src: "/images/menu-dessert-fondant.jpg",
    alt: "Dark chocolate fondant mousse crowned with crisp caramelized lace tuile in warm candlelight",
    width: 1000,
    height: 750,
  },
  elixir: {
    src: "/images/menu-beverage-elixir.jpg",
    alt: "Crystal stemware and glowing beeswax taper candle in an antique bronze holder on dark walnut",
    width: 1000,
    height: 750,
  },
  chefsTable: {
    src: "/images/chefs-table-tableware.jpg",
    alt: "Intimate Chef's Table place setting with dark stoneware, folded linen, vintage silver, and beeswax candle",
    width: 1200,
    height: 675,
  },
  privateSalon: {
    src: "/images/private-dining-salon.jpg",
    alt: "Private dining salon illuminated by warm candlelight against fluted walnut millwork",
    width: 1200,
    height: 675,
  },
  portfolioCover: {
    src: "/images/portfolio-cover.jpg",
    alt: "Maison Aurelia luxury hospitality showcase cover",
    width: 1200,
    height: 675,
  },
} as const;

export type RestaurantImageKey = keyof typeof RESTAURANT_IMAGES;
