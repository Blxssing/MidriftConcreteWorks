import { getCategory, type PhotoSlot } from "@/data/products";
import { projects } from "@/data/projects";

export type TourPhoto = {
  src: string;
  alt: string;
  /** True when the product list captions this picture as an example, so the card says so too. */
  example: boolean;
  /** CSS object-position, for photos whose subject is not in the middle. */
  focus?: string;
};

export type TourChapter = {
  /** Product family slug: the button opens /products/<slug>. */
  slug: string;
  heading: string;
  line: string;
  button: string;
  /** Back to front: the last photo sits on top. */
  photos: TourPhoto[];
};

const fromSlot = (slot: PhotoSlot | undefined, focus?: string): TourPhoto[] =>
  slot?.image
    ? [
        {
          src: slot.image,
          alt: slot.note,
          example: /example photo$/.test(slot.note),
          ...(focus ? { focus } : {}),
        },
      ]
    : [];

/** The first photo of a product, with its own caption. */
const product = (category: string, slug: string, focus?: string) =>
  fromSlot(getCategory(category)?.products.find((p) => p.slug === slug)?.photoSlots[0], focus);

/** A photo of the whole family, by its place in the family's photo list. */
const family = (category: string, index: number, focus?: string) =>
  fromSlot(getCategory(category)?.photoSlots[index], focus);

/** The main photo of one of Midrift's own jobs. */
const project = (slug: string, focus?: string): TourPhoto[] =>
  projects
    .filter((p) => p.slug === slug)
    .map((p) => ({ src: p.image, alt: p.name, example: false, ...(focus ? { focus } : {}) }));

/** One chapter per product family, in the order the home page introduces them. */
export const tourChapters: TourChapter[] = [
  {
    slug: "cabro",
    heading: "Cabro paving",
    line: "Blocks that lock together to carry traffic on driveways, parking yards and estate roads.",
    button: "Tap to see cabro",
    photos: [
      ...product("cabro", "cabro-meera-heera"),
      ...family("cabro", 1, "50% 100%"),
      ...product("cabro", "venus-cabro"),
      ...family("cabro", 0),
    ],
  },
  {
    slug: "paving-slabs",
    heading: "Paving slabs",
    line: "Even thickness, so your walkway, terrace or courtyard lays level.",
    button: "Tap to see slabs",
    photos: [
      ...family("paving-slabs", 1, "50% 100%"),
      ...family("paving-slabs", 2),
      ...family("paving-slabs", 0),
    ],
  },
  {
    slug: "concrete-blocks",
    heading: "Concrete blocks",
    line: "Even sizes waste less mortar and speed up building. We also cast balustrades, posts and tiles.",
    button: "Tap to see blocks",
    photos: [
      ...product("concrete-blocks", "ballostad-1-5ft"),
      ...product("concrete-blocks", "hollow-blocks"),
      ...product("concrete-blocks", "solid-blocks"),
      ...product("concrete-blocks", "hollow-pot-blocks"),
    ],
  },
  {
    slug: "ventilation-blocks",
    heading: "Ventilation blocks",
    line: "Bring in air and daylight while keeping your building private and secure.",
    button: "Tap to see vent blocks",
    photos: [
      ...family("ventilation-blocks", 1),
      ...product("ventilation-blocks", "louvers"),
      ...product("ventilation-blocks", "grill-ventilation"),
      ...product("ventilation-blocks", "netted-ventilation"),
    ],
  },
  {
    slug: "road-concrete",
    heading: "Culverts, drains and kerbs",
    line: "Culverts carry water under the road, drains move it away, and kerbs hold the paving in.",
    button: "Tap to see road works",
    photos: [
      ...family("road-concrete", 1),
      ...product("road-concrete", "shallow-drain"),
      ...product("road-concrete", "road-kerbs"),
      ...product("road-concrete", "culverts"),
    ],
  },
  {
    slug: "t-beam",
    heading: "Concrete T-beams",
    line: "Straight, ready-made beams for suspended floors and roofs, so installation is quick.",
    button: "Tap to see T-beams",
    photos: [
      ...family("t-beam", 1),
      ...project("tbeam-suspended-slab"),
      ...family("t-beam", 3, "50% 70%"),
      ...family("t-beam", 0),
    ],
  },
  {
    slug: "building-infrastructure",
    heading: "Building parts",
    line: "Sills and coping that keep rain off your walls, plus waffle units and double sinks.",
    button: "Tap to see parts",
    photos: [
      ...product("building-infrastructure", "waffles"),
      ...product("building-infrastructure", "pillar-coping"),
      ...product("building-infrastructure", "wall-coping"),
      ...product("building-infrastructure", "double-sink"),
    ],
  },
  {
    slug: "custom-precast",
    heading: "Made to your design",
    line: "Need a shape we do not have? We make the mould and cast it for your project.",
    button: "Tap to see custom work",
    photos: [
      ...family("custom-precast", 1),
      ...product("cabro", "custom-paving-designs"),
      ...product("ventilation-blocks", "custom-ventilation-designs"),
      ...project("borehole-site-perimeter-fencing"),
    ],
  },
];
