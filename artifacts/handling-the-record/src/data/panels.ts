export type PanelLayout =
  | "full-image"
  | "image-left-text-right"
  | "black-monoline"
  | "archival-cluster";

export interface SpinePanel {
  id: string;
  number: string;
  title: string;
  lines: string[];
  layout: PanelLayout;
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  cluster?: { src: string; alt: string; caption?: string }[];
  overlayOpacity?: number;
  portalSlug?: string;
}

export const spinePanels: SpinePanel[] = [
  {
    id: "entry",
    number: "01",
    title: "A Street We Did Not Know",
    lines: ["We came to this project through a street of trees."],
    layout: "full-image",
    image: "/images/christmas-tree-lane/ctl-daytime-mountains.jpg",
    imageAlt: "Christmas Tree Lane with deodars along Santa Rosa Avenue",
    imageCredit: "Santa Rosa Avenue, Altadena",
    overlayOpacity: 0.55,
  },
  {
    id: "himalaya",
    number: "02",
    title: "A Tree From the Himalaya",
    lines: [
      "Cedrus deodara carried its name across mountains, gardens, seed networks, and streets.",
    ],
    layout: "full-image",
    image: "/images/deodar-himalaya/de-fabeck-deodar-forest.png",
    imageAlt: "Watercolor of a deodar forest in the Himalaya",
    imageCredit: "Frederick William Alexander de Fabeck (1830–1912)",
    overlayOpacity: 0.45,
  },
  {
    id: "italy",
    number: "03",
    title: "An Imagined Landscape From Italy",
    lines: [
      "Woodbury saw Himalayan trees in an Italian garden and imagined a California boulevard.",
    ],
    layout: "full-image",
    image: "/images/imagined-altadenas/woodbury-house.jpg",
    imageAlt: "The Woodbury house in Altadena",
    imageCredit: "The Woodbury house, Altadena — public domain",
    overlayOpacity: 0.55,
    portalSlug: "imagined-altadenas",
  },
  {
    id: "seeds",
    number: "04",
    title: "The Seeds, 1883",
    lines: ["The USDA made the transfer possible."],
    layout: "image-left-text-right",
    image: "/images/deodar-himalaya/usda-olmstead-1896.jpg",
    imageAlt: "USDA Olmstead document, 1896",
    imageCredit: "USDA — Olmstead, 1896",
  },
  {
    id: "planting",
    number: "05",
    title: "The Planting, 1885",
    lines: ["In 1885, the seedlings were planted along Santa Rosa Avenue."],
    layout: "full-image",
    image: "/images/christmas-tree-lane/ctl-spnb-c1930.jpg",
    imageAlt: "Santa Rosa Avenue deodars, circa 1930",
    imageCredit: "Security Pacific National Bank Collection, c. 1930",
    overlayOpacity: 0.55,
    portalSlug: "plants-that-were-there-first",
  },
  {
    id: "mansion",
    number: "06",
    title: "The Mansion That Was Never Built",
    lines: ["Thomas Hoag was named.", "The workers were not."],
    layout: "black-monoline",
    portalSlug: "land-and-claims",
  },
  {
    id: "archive-gap",
    number: "07",
    title: "What the Archive Keeps and Erases",
    lines: ["No names.", "No photographs.", "No wage records."],
    layout: "black-monoline",
    portalSlug: "archive-process",
  },
  {
    id: "sphinx",
    number: "08",
    title: "The Sphinx Ranch Journals",
    lines: [
      "Nearby journals mention Chinese workers, but not definitively the deodar planters.",
    ],
    layout: "image-left-text-right",
    image: "/images/christmas-tree-lane/ctl-schultheis-photographer.jpg",
    imageAlt: "Schultheis photographing Christmas Tree Lane",
    imageCredit: "Schultheis Collection — Los Angeles Public Library",
    portalSlug: "black-community-archive-silence",
  },
  {
    id: "closest-images",
    number: "09",
    title: "The Closest Images We Found",
    lines: ["The closest images we found were not proof, but traces."],
    layout: "archival-cluster",
    cluster: [
      {
        src: "/images/christmas-tree-lane/ctl-usc-1931.webp",
        alt: "Christmas Tree Lane, 1931",
        caption: "USC Libraries, 1931",
      },
      {
        src: "/images/christmas-tree-lane/ctl-usc-1953.webp",
        alt: "Christmas Tree Lane, 1953",
        caption: "USC Libraries, 1953",
      },
      {
        src: "/images/christmas-tree-lane/ctl-herald-examiner-1960.jpg",
        alt: "Christmas Tree Lane, Herald-Examiner, 1960",
        caption: "Herald-Examiner, 1960",
      },
    ],
    portalSlug: "fire-water-foothills",
  },
  {
    id: "remain",
    number: "10",
    title: "The Trees Remain",
    lines: [
      "The mansion was never built.",
      "The workers were never recorded.",
      "The trees are still there.",
    ],
    layout: "full-image",
    image: "/images/christmas-tree-lane/ctl-daytime-mountains.jpg",
    imageAlt: "The deodars of Santa Rosa Avenue today",
    imageCredit: "Santa Rosa Avenue, Altadena — present day",
    overlayOpacity: 0.5,
  },
];
