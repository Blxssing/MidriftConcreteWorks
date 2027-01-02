import { getCategory } from "@/data/products";

export type TourPhoto = { src: string; alt: string };

export type TourChapter = {
  /** Product family slug: the button opens /products/<slug>. */
  slug: string;
  heading: string;
  line: string;
  button: string;
  photos: TourPhoto[];
};

/** Photos of named products in a family, taken from the product list. */
const productPhotos = (category: string, slugs: string[]): TourPhoto[] =>
  slugs.flatMap((slug) => {
    const product = getCategory(category)?.products.find((p) => p.slug === slug);
    return product?.image ? [{ src: product.image, alt: product.name }] : [];
  });

/** Photos of the family itself, for families without separate products. */
const familyPhotos = (category: string, alt: string): TourPhoto[] =>
  (getCategory(category)?.photoSlots ?? []).flatMap((s, i) =>
    s.image ? [{ src: s.image, alt: `${alt} ${i + 1}` }] : [],
  );

/** One chapter per product family, in the order the home page introduces them. */
export const tourChapters: TourChapter[] = [
  {
    slug: "cabro",
    heading: "Cabro paving",
    line: "Blocks that lock together to carry traffic on driveways, parking yards and estate roads.",
    button: "Tap to see cabro",
    photos: productPhotos("cabro", [
      "venus-cabro",
      "arrow-paver",
      "cabro-meera-heera",
      "uni-large",
    ]),
  },
  {
    slug: "paving-slabs",
    heading: "Paving slabs",
    line: "Even thickness, so your walkway, terrace or courtyard lays level.",
    button: "Tap to see slabs",
    photos: familyPhotos("paving-slabs", "Paving slabs laid by Midrift, photo"),
  },
  {
    slug: "concrete-blocks",
    heading: "Concrete blocks",
    line: "Even sizes waste less mortar and speed up building. We also cast balustrades, posts and tiles.",
    button: "Tap to see blocks",
    photos: productPhotos("concrete-blocks", [
      "hollow-blocks",
      "solid-blocks",
      "interlocking-blocks",
      "ballostad-2ft",
    ]),
  },
  {
    slug: "ventilation-blocks",
    heading: "Ventilation blocks",
    line: "Bring in air and daylight while keeping your building private and secure.",
    button: "Tap to see vent blocks",
    photos: productPhotos("ventilation-blocks", [
      "smooth-ventilation",
      "grill-ventilation",
      "netted-ventilation",
      "louvers",
    ]),
  },
  {
    slug: "road-concrete",
    heading: "Culverts, drains and kerbs",
    line: "Culverts carry water under the road, drains move it away, and kerbs hold the paving in.",
    button: "Tap to see road works",
    photos: productPhotos("road-concrete", [
      "culverts",
      "road-kerbs",
      "shallow-drain",
      "kenha-boundary-markers",
    ]),
  },
  {
    slug: "t-beam",
    heading: "Concrete T-beams",
    line: "Straight, ready-made beams for suspended floors and roofs, so installation is quick.",
    button: "Tap to see T-beams",
    photos: familyPhotos("t-beam", "Precast T-beams from the Midrift yard, photo"),
  },
  {
    slug: "building-infrastructure",
    heading: "Building parts",
    line: "Sills and coping that keep rain off your walls, plus waffle units and double sinks.",
    button: "Tap to see parts",
    photos: productPhotos("building-infrastructure", [
      "waffles",
      "double-sink",
      "wall-coping",
      "window-seals",
    ]),
  },
  {
    slug: "custom-precast",
    heading: "Made to your design",
    line: "Need a shape we do not have? We make the mould and cast it for your project.",
    button: "Tap to see custom work",
    photos: [
      ...familyPhotos("custom-precast", "Custom precast units from the Midrift yard, photo"),
      ...productPhotos("cabro", ["custom-paving-designs"]),
      ...productPhotos("ventilation-blocks", ["custom-ventilation-designs"]),
    ],
  },
];
