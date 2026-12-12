import { resolveLocalImages } from "@/data/product-images";

export type ProductAvailability = "sample" | "available" | "sold-out";
export type ProductView = "main" | "photo2" | "photo3" | "photo4";
export type ProductPhotoSlot = {
  view: ProductView;
  label: string;
  filename: string;
  src?: string;
  placeholder?: boolean;
};

export type StoreProduct = {
  id: string;
  name: string;
  slug: string;
  description: string;
  pricePkr: number;
  compareAtPkr: number;
  discountPercent: number;
  images: ProductPhotoSlot[];
  photo: string;
  sizes: string[];
  colors: string[];
  availability: ProductAvailability;
  category: string;
  artStyle: "evergreen" | "cobalt" | "clay" | "graphite";
};

const views: { view: ProductView; label: string }[] = [
  { view: "main", label: "Main" },
  { view: "photo2", label: "Photo 2" },
  { view: "photo3", label: "Photo 3" },
  { view: "photo4", label: "Photo 4" },
];

// Products 1–40 get a main photo plus 3 more; the rest get the main photo only.
export const GALLERY_PRODUCT_COUNT = 40;

const slotFileName = (productNumber: string, view: ProductView) =>
  `product-${productNumber}-${view === "main" ? "main" : `photo-${view.slice(5)}`}`;

// "% off" badges; the selling price stays pricePkr.
const discountSteps = [20, 15, 25, 10, 30];

export function compareAtPrice(pricePkr: number, discountPercent: number) {
  return Math.round((pricePkr * 100) / (100 - discountPercent) / 100) * 100;
}

const colorOptions = [
  ["Evergreen", "Graphite", "Cobalt"],
  ["Cobalt", "Graphite", "Navy"],
  ["Sand", "Clay", "Evergreen"],
  ["Graphite", "Cobalt", "Black"],
  ["Black", "White", "Red"],
  ["Navy", "Burgundy", "Grey"],
  ["Olive", "Teal", "Black"],
  ["White", "Cobalt", "Sand"],
  ["Burgundy", "Black", "Grey"],
  ["Clay", "Olive", "Navy"],
];

const artwork = [
  {
    id: "stride-core",
    number: 1,
    name: "Core Track Set",
    slug: "core-track-set",
    description:
      "A streamlined two-piece tracksuit built for warm-ups, travel, and everyday movement.",
    pricePkr: 6499,
    colorSet: 0,
    category: "Matching sets",
    artStyle: "evergreen" as const,
  },
  {
    id: "stride-pace",
    number: 2,
    name: "Pace Zip Tracksuit",
    slug: "pace-zip-tracksuit",
    description: "A light-layer tracksuit with a full-zip top and clean athletic lines.",
    pricePkr: 6499,
    colorSet: 1,
    category: "Matching sets",
    artStyle: "cobalt" as const,
  },
  {
    id: "stride-core-motion",
    number: 3,
    name: "Core Motion Track Set",
    slug: "core-motion-track-set",
    description: "A lightweight track set with an easy fit for warm-ups and daily movement.",
    pricePkr: 5499,
    colorSet: 2,
    category: "Matching sets",
    artStyle: "evergreen" as const,
  },
  {
    id: "stride-cityline-zip",
    number: 4,
    name: "Cityline Zip Set",
    slug: "cityline-zip-set",
    description: "A full-zip tracksuit designed for comfortable layering around town.",
    pricePkr: 3499,
    colorSet: 3,
    category: "Zip sets",
    artStyle: "cobalt" as const,
  },
  {
    id: "stride-01",
    number: 5,
    name: "Velocity Track Set",
    slug: "velocity-track-set",
    description: "A clean two-piece tracksuit for everyday movement and travel.",
    pricePkr: 3499,
    colorSet: 4,
    category: "Matching sets",
    artStyle: "evergreen" as const,
  },
  {
    id: "stride-02",
    number: 6,
    name: "Sprint Zip Set",
    slug: "sprint-zip-set",
    description: "A zip-front tracksuit with a streamlined athletic silhouette.",
    pricePkr: 5499,
    colorSet: 5,
    category: "Zip sets",
    artStyle: "cobalt" as const,
  },
  {
    id: "stride-03",
    number: 7,
    name: "Motion Everyday Set",
    slug: "motion-everyday-set",
    description: "A relaxed tracksuit for daily wear and easy layering.",
    pricePkr: 6499,
    colorSet: 6,
    category: "Everyday",
    artStyle: "clay" as const,
  },
  {
    id: "stride-04",
    number: 8,
    name: "Active Form Tracksuit",
    slug: "active-form-tracksuit",
    description: "A versatile tracksuit made for active days and recovery.",
    pricePkr: 5499,
    colorSet: 7,
    category: "Training",
    artStyle: "graphite" as const,
  },
  {
    id: "stride-05",
    number: 9,
    name: "Court Side Set",
    slug: "court-side-set",
    description: "A court-inspired tracksuit for warm-ups and off-duty wear.",
    pricePkr: 3499,
    colorSet: 8,
    category: "Matching sets",
    artStyle: "evergreen" as const,
  },
  {
    id: "stride-06",
    number: 10,
    name: "Warm-Up Classic",
    slug: "warm-up-classic",
    description: "A classic warm-up tracksuit with an easy everyday fit.",
    pricePkr: 5499,
    colorSet: 9,
    category: "Warm-ups",
    artStyle: "cobalt" as const,
  },
  {
    id: "stride-07",
    number: 11,
    name: "Off-Duty Track Set",
    slug: "off-duty-track-set",
    description: "A laid-back tracksuit for travel and everyday comfort.",
    pricePkr: 6499,
    colorSet: 0,
    category: "Everyday",
    artStyle: "clay" as const,
  },
  {
    id: "stride-08",
    number: 12,
    name: "Trackline Zip Set",
    slug: "trackline-zip-set",
    description: "A simple zip tracksuit with a clean, athletic finish.",
    pricePkr: 6499,
    colorSet: 1,
    category: "Zip sets",
    artStyle: "graphite" as const,
  },
  {
    id: "stride-09",
    number: 13,
    name: "Field Day Tracksuit",
    slug: "field-day-tracksuit",
    description: "An easy tracksuit for outdoor days and comfortable layering.",
    pricePkr: 3499,
    colorSet: 2,
    category: "Everyday",
    artStyle: "evergreen" as const,
  },
  {
    id: "stride-10",
    number: 14,
    name: "Relay Track Set",
    slug: "relay-track-set",
    description: "A movement-ready tracksuit for warm-ups, travel, and rest days.",
    pricePkr: 6499,
    colorSet: 3,
    category: "Matching sets",
    artStyle: "cobalt" as const,
  },
  {
    id: "stride-11",
    number: 15,
    name: "City Pace Tracksuit",
    slug: "city-pace-tracksuit",
    description: "A city-ready tracksuit with a comfortable everyday silhouette.",
    pricePkr: 5499,
    colorSet: 4,
    category: "Everyday",
    artStyle: "clay" as const,
  },
  {
    id: "stride-12",
    number: 16,
    name: "Baseline Zip Tracksuit",
    slug: "baseline-zip-tracksuit",
    description: "A zip-front tracksuit for casual wear and active routines.",
    pricePkr: 5499,
    colorSet: 5,
    category: "Zip sets",
    artStyle: "graphite" as const,
  },
  {
    id: "stride-13",
    number: 17,
    name: "Endurance Track Set",
    slug: "endurance-track-set",
    description: "A versatile tracksuit suited to training and recovery days.",
    pricePkr: 3499,
    colorSet: 6,
    category: "Training",
    artStyle: "evergreen" as const,
  },
  {
    id: "stride-14",
    number: 18,
    name: "Warm-Up Essential",
    slug: "warm-up-essential",
    description: "An everyday warm-up tracksuit for movement and comfort.",
    pricePkr: 3499,
    colorSet: 7,
    category: "Warm-ups",
    artStyle: "cobalt" as const,
  },
  {
    id: "stride-15",
    number: 19,
    name: "Street Motion Set",
    slug: "street-motion-set",
    description: "A street-inspired tracksuit with an easy relaxed fit.",
    pricePkr: 3499,
    colorSet: 8,
    category: "Everyday",
    artStyle: "clay" as const,
  },
  {
    id: "stride-16",
    number: 20,
    name: "Sprintline Tracksuit",
    slug: "sprintline-tracksuit",
    description: "A streamlined tracksuit designed around everyday movement.",
    pricePkr: 5499,
    colorSet: 9,
    category: "Training",
    artStyle: "graphite" as const,
  },
  {
    id: "stride-17",
    number: 21,
    name: "Travel Light Set",
    slug: "travel-light-set",
    description: "A comfortable tracksuit for long journeys and daily wear.",
    pricePkr: 3499,
    colorSet: 0,
    category: "Travel",
    artStyle: "evergreen" as const,
  },
  {
    id: "stride-18",
    number: 22,
    name: "Full Zip Runner Set",
    slug: "full-zip-runner-set",
    description: "A full-zip tracksuit for runs, warm-ups, and easy layering.",
    pricePkr: 5499,
    colorSet: 1,
    category: "Zip sets",
    artStyle: "cobalt" as const,
  },
  {
    id: "stride-19",
    number: 23,
    name: "Weekend Track Suit",
    slug: "weekend-track-suit",
    description: "A relaxed tracksuit for weekends and everyday plans.",
    pricePkr: 3499,
    colorSet: 2,
    category: "Everyday",
    artStyle: "clay" as const,
  },
  {
    id: "stride-recovery-pace",
    number: 24,
    name: "Recovery Pace Set",
    slug: "recovery-pace-set",
    description: "A relaxed tracksuit for recovery days, easy travel, and everyday comfort.",
    pricePkr: 3499,
    colorSet: 4,
    category: "Recovery",
    artStyle: "clay" as const,
  },
  {
    id: "stride-21",
    number: 25,
    name: "Urban Sprint Set",
    slug: "urban-sprint-set",
    description: "A city-inspired tracksuit for movement and everyday wear.",
    pricePkr: 3499,
    colorSet: 4,
    category: "Training",
    artStyle: "evergreen" as const,
  },
  {
    id: "stride-22",
    number: 26,
    name: "Pace Maker Tracksuit",
    slug: "pace-maker-tracksuit",
    description: "A versatile tracksuit for active routines and recovery.",
    pricePkr: 3499,
    colorSet: 5,
    category: "Training",
    artStyle: "cobalt" as const,
  },
  {
    id: "stride-23",
    number: 27,
    name: "Everyday Motion Set",
    slug: "everyday-motion-set",
    description: "A simple tracksuit for relaxed movement through the day.",
    pricePkr: 5499,
    colorSet: 6,
    category: "Everyday",
    artStyle: "clay" as const,
  },
  {
    id: "stride-24",
    number: 28,
    name: "Track Club Classic",
    slug: "track-club-classic",
    description: "A classic two-piece tracksuit with an athletic profile.",
    pricePkr: 3499,
    colorSet: 7,
    category: "Matching sets",
    artStyle: "graphite" as const,
  },
  {
    id: "stride-25",
    number: 29,
    name: "Recovery Day Set",
    slug: "recovery-day-set",
    description: "A comfortable tracksuit for winding down after active days.",
    pricePkr: 3499,
    colorSet: 8,
    category: "Recovery",
    artStyle: "evergreen" as const,
  },
  {
    id: "stride-26",
    number: 30,
    name: "Northside Zip Set",
    slug: "northside-zip-set",
    description: "A zip-front tracksuit for daily layering and movement.",
    pricePkr: 6499,
    colorSet: 9,
    category: "Zip sets",
    artStyle: "cobalt" as const,
  },
  {
    id: "stride-27",
    number: 31,
    name: "Active Core Tracksuit",
    slug: "active-core-tracksuit",
    description: "A versatile core tracksuit for training and everyday wear.",
    pricePkr: 3499,
    colorSet: 0,
    category: "Training",
    artStyle: "clay" as const,
  },
  {
    id: "stride-28",
    number: 32,
    name: "Off-Grid Track Set",
    slug: "off-grid-track-set",
    description: "A laid-back tracksuit for travel and off-duty days.",
    pricePkr: 3499,
    colorSet: 1,
    category: "Travel",
    artStyle: "graphite" as const,
  },
  {
    id: "stride-29",
    number: 33,
    name: "Momentum Zip Suit",
    slug: "momentum-zip-suit",
    description: "A zip-up tracksuit for warm-ups and daily movement.",
    pricePkr: 3499,
    colorSet: 2,
    category: "Zip sets",
    artStyle: "evergreen" as const,
  },
  {
    id: "stride-30",
    number: 34,
    name: "City Runner Set",
    slug: "city-runner-set",
    description: "A city-ready tracksuit for running and everyday routines.",
    pricePkr: 3499,
    colorSet: 3,
    category: "Training",
    artStyle: "cobalt" as const,
  },
  {
    id: "stride-31",
    number: 35,
    name: "Easy Pace Tracksuit",
    slug: "easy-pace-tracksuit",
    description: "An easy-fit tracksuit for comfortable everyday wear.",
    pricePkr: 3499,
    colorSet: 4,
    category: "Everyday",
    artStyle: "clay" as const,
  },
  {
    id: "stride-32",
    number: 36,
    name: "Warm-Up Runner Set",
    slug: "warm-up-runner-set",
    description: "A warm-up tracksuit for pre-run layers and recovery.",
    pricePkr: 3499,
    colorSet: 5,
    category: "Warm-ups",
    artStyle: "graphite" as const,
  },
  {
    id: "stride-33",
    number: 37,
    name: "Trackside Everyday Set",
    slug: "trackside-everyday-set",
    description: "A relaxed tracksuit for everyday outings and travel.",
    pricePkr: 3499,
    colorSet: 6,
    category: "Everyday",
    artStyle: "evergreen" as const,
  },
  {
    id: "stride-34",
    number: 38,
    name: "Fast Lane Tracksuit",
    slug: "fast-lane-tracksuit",
    description: "A movement-focused tracksuit for active days.",
    pricePkr: 14500,
    colorSet: 7,
    category: "Training",
    artStyle: "cobalt" as const,
  },
  {
    id: "stride-35",
    number: 39,
    name: "Studio Track Set",
    slug: "studio-track-set",
    description: "A clean tracksuit for studio warm-ups and relaxed wear.",
    pricePkr: 11800,
    colorSet: 8,
    category: "Warm-ups",
    artStyle: "clay" as const,
  },
  {
    id: "stride-36",
    number: 40,
    name: "Side Line Zip Set",
    slug: "side-line-zip-set",
    description: "A zip tracksuit with a classic, athletic everyday feel.",
    pricePkr: 13900,
    colorSet: 9,
    category: "Zip sets",
    artStyle: "graphite" as const,
  },
  {
    id: "stride-37",
    number: 41,
    name: "Daily Stride Tracksuit",
    slug: "daily-stride-tracksuit",
    description: "An everyday tracksuit for comfortable movement all day.",
    pricePkr: 12900,
    colorSet: 0,
    category: "Everyday",
    artStyle: "evergreen" as const,
  },
  {
    id: "stride-38",
    number: 42,
    name: "Team Pace Set",
    slug: "team-pace-set",
    description: "A team-inspired tracksuit for warm-ups and travel.",
    pricePkr: 14500,
    colorSet: 1,
    category: "Matching sets",
    artStyle: "cobalt" as const,
  },
  {
    id: "stride-39",
    number: 43,
    name: "Open Road Track Suit",
    slug: "open-road-track-suit",
    description: "A travel-ready tracksuit for long days on the move.",
    pricePkr: 11800,
    colorSet: 2,
    category: "Travel",
    artStyle: "clay" as const,
  },
  {
    id: "stride-40",
    number: 44,
    name: "Motion Zip Classic",
    slug: "motion-zip-classic",
    description: "A classic zip-front tracksuit for daily wear.",
    pricePkr: 13900,
    colorSet: 3,
    category: "Zip sets",
    artStyle: "graphite" as const,
  },
  {
    id: "stride-41",
    number: 45,
    name: "Recovery Track Set",
    slug: "recovery-track-set",
    description: "A relaxed tracksuit for rest days and recovery.",
    pricePkr: 12900,
    colorSet: 4,
    category: "Recovery",
    artStyle: "evergreen" as const,
  },
  {
    id: "stride-42",
    number: 46,
    name: "Summit Warm-Up Suit",
    slug: "summit-warm-up-suit",
    description: "A warm-up tracksuit for layering before and after activity.",
    pricePkr: 14500,
    colorSet: 5,
    category: "Warm-ups",
    artStyle: "cobalt" as const,
  },
  {
    id: "stride-43",
    number: 47,
    name: "After Hours Tracksuit",
    slug: "after-hours-tracksuit",
    description: "An easy tracksuit for evenings, travel, and off-duty plans.",
    pricePkr: 11800,
    colorSet: 6,
    category: "Everyday",
    artStyle: "clay" as const,
  },
  {
    id: "stride-44",
    number: 48,
    name: "Track Forward Set",
    slug: "track-forward-set",
    description: "A versatile tracksuit built for movement and daily routines.",
    pricePkr: 13900,
    colorSet: 7,
    category: "Matching sets",
    artStyle: "graphite" as const,
  },
  {
    id: "stride-45",
    number: 49,
    name: "Final Lap Tracksuit",
    slug: "final-lap-tracksuit",
    description: "A comfortable tracksuit for training, cool-downs, and beyond.",
    pricePkr: 12900,
    colorSet: 8,
    category: "Training",
    artStyle: "evergreen" as const,
  },
  {
    id: "stride-46",
    number: 50,
    name: "All Day Track Set",
    slug: "all-day-track-set",
    description: "A relaxed tracksuit for everyday wear from morning to night.",
    pricePkr: 14500,
    colorSet: 9,
    category: "Everyday",
    artStyle: "cobalt" as const,
  },
];

// Each product keeps its own number (and photo folder) even when others are removed.
export const products: StoreProduct[] = artwork.map(({ number, ...item }) => {
  const index = number - 1;
  const productNumber = String(number).padStart(2, "0");
  const slots = number <= GALLERY_PRODUCT_COUNT ? views : views.slice(0, 1);
  const localImages = resolveLocalImages(
    `${productNumber}-${item.slug}`,
    slots.map((slot) => slot.view),
  );
  const images = slots.map(({ view, label }) => ({
    view,
    label,
    filename: `${slotFileName(productNumber, view)}.webp`,
    ...(localImages[view]
      ? { src: localImages[view].src, placeholder: localImages[view].placeholder }
      : {}),
  }));

  const discountPercent = discountSteps[index % discountSteps.length] ?? 0;

  return {
    ...item,
    compareAtPkr: compareAtPrice(item.pricePkr, discountPercent),
    discountPercent,
    images,
    photo: images.find((image) => image.view === "main")?.src ?? "",
    sizes: ["M", "L", "XL", "XXL"],
    colors: colorOptions[item.colorSet % colorOptions.length] ?? colorOptions[0] ?? [],
    availability: "available",
  };
});

export function findProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
// Listing order by product number: best-looking model photos first, then a colour mix.
// Products not named here (38+) stay in code and keep their pages, but are hidden from listings.
export const LISTING_ORDER = [
  1, 2, 3, 7, 5, 14, 21, 13, 9, 18, 20, 15, 34, 23, 24, 12, 6, 26, 32, 28, 8, 16, 35, 29, 25, 10, 27, 19,
  30, 11, 22, 33, 17, 31, 36, 37,
];
export const VISIBLE_PRODUCT_COUNT = LISTING_ORDER.length;
const productByNumber = new Map(artwork.map((item, i) => [item.number, products[i]!]));
export const visibleProducts: StoreProduct[] = LISTING_ORDER.flatMap((n) => {
  const product = productByNumber.get(n);
  return product ? [product] : [];
});
