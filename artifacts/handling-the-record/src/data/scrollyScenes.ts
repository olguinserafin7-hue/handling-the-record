export type SceneTheme = "dark" | "light";
export type SceneAlignment = "left" | "center" | "right";
export type SceneType =
  | "standard"
  | "quote"
  | "title-card"
  | "archive"
  | "researcher"
  | "portal";

export type ArchiveStatus = "ghost" | "confirmed" | "partial" | "field-note";

export interface StoryScene {
  id: string;
  type: SceneType;
  theme: SceneTheme;
  alignment: SceneAlignment;
  label?: string;
  headline?: string;
  body?: string;
  image?: string;
  imageAlt?: string;
  imageAuthor?: string;
  imageDate?: string;
  imageCollection?: string;
  imageInstitution?: string;
  overlayOpacity?: number;
  archiveStatus?: ArchiveStatus;
  archiveNote?: string;
  researcherName?: string;
  essaySlug?: string;
}

export const storyScenes: StoryScene[] = [
  // ── 00 Introduction ──────────────────────────────────────────
  {
    id: "intro-a",
    type: "title-card",
    theme: "light",
    alignment: "center",
    label: "00 — Introduction",
    headline: "Ten Weeks of Archives",
    body: "A project by the UCLA Urban Humanities Initiative and cityLAB, Spring 2026.\nEvan Eshel · Isabel Filson · Hugo Fortin · Serafin Olguin · Sarahy Torres",
  },
  {
    id: "intro-b",
    type: "quote",
    theme: "light",
    alignment: "center",
    headline: "We followed a question further than we expected.",
    body: "And found that the question kept opening outward.",
  },

  // ── 01 Christmas Tree Lane ────────────────────────────────────
  {
    id: "01-a",
    type: "standard",
    theme: "dark",
    alignment: "left",
    label: "01 — Christmas Tree Lane",
    headline: "We came to this project through a street of trees.",
    image: "/images/christmas-tree-lane/ctl-daytime-mountains.jpg",
    imageAlt: "Christmas Tree Lane — Santa Rosa Avenue looking north",
    imageInstitution: "Security Pacific National Bank Collection — Los Angeles Public Library",
    overlayOpacity: 0.48,
  },
  {
    id: "01-b",
    type: "standard",
    theme: "dark",
    alignment: "left",
    label: "01 — Christmas Tree Lane",
    headline: "After the Eaton Fire of January 2025, the deodars had survived.",
    body: "Nobody exactly knew why. That small, stubborn fact was the beginning of our research.",
    image: "/images/christmas-tree-lane/ctl-usc-1931.webp",
    imageAlt: "Christmas Tree Lane, 1931",
    imageDate: "1931",
    imageInstitution: "USC Libraries",
    overlayOpacity: 0.55,
  },
  {
    id: "01-c",
    type: "standard",
    theme: "dark",
    alignment: "right",
    label: "01 — Christmas Tree Lane",
    headline: "The trees were photographed, celebrated, and remembered.",
    image: "/images/christmas-tree-lane/ctl-spnb-c1930.jpg",
    imageAlt: "Altadena's Christmas Tree Lane, c. 1930",
    imageDate: "c. 1930",
    imageCollection: "Security Pacific National Bank Collection",
    imageInstitution: "Los Angeles Public Library",
    overlayOpacity: 0.45,
  },
  {
    id: "01-d",
    type: "quote",
    theme: "dark",
    alignment: "center",
    headline: "The people who planted them\nwere not.",
    image: "/images/christmas-tree-lane/ctl-herald-examiner-1960.jpg",
    imageAlt: "Christmas Tree Lane",
    imageDate: "December 26, 1960",
    imageCollection: "Herald-Examiner Collection",
    imageInstitution: "Los Angeles Public Library",
    overlayOpacity: 0.72,
  },
  {
    id: "01-e",
    type: "archive",
    theme: "dark",
    alignment: "center",
    label: "01 — The Archive",
    headline: "\"of Chinese and Spanish descent.\"",
    body: "The archive narrowed their presence to a single phrase.",
    archiveStatus: "partial",
    archiveNote: "The phrase appears in one document. We have found no corroborating record naming any individual worker.",
    image: "/images/christmas-tree-lane/ctl-usc-1953.webp",
    imageAlt: "Christmas Tree Lane, 1953",
    imageInstitution: "USC Libraries",
    overlayOpacity: 0.82,
  },

  // ── 02 A Tree From the Himalaya ──────────────────────────────
  {
    id: "02-a",
    type: "standard",
    theme: "dark",
    alignment: "left",
    label: "02 — A Tree From the Himalaya",
    headline: "Cedrus deodara.",
    body: "The name is Sanskrit: deva-dāru — wood of the gods.",
    image: "/images/deodar-himalaya/illustration-de-fabeck-1864.jpeg",
    imageAlt: "Botanical illustration of deodar trees in the Himalaya",
    imageAuthor: "Frederick William Alexander de Fabeck",
    imageDate: "1864",
    imageInstitution: "Bengal Rare Books Society of India",
    overlayOpacity: 0.52,
  },
  {
    id: "02-b",
    type: "standard",
    theme: "dark",
    alignment: "right",
    label: "02 — A Tree From the Himalaya",
    body: "European botanists arrived in the Himalayas and found a tree already named, already sacred, already known. They gave it a Latin name and preserved the original word — and all its poetry.",
    image: "/images/deodar-himalaya/watercolour-cone-prinsep-c1862.jpg",
    imageAlt: "Watercolour of the cone of Cedrus deodara",
    imageAuthor: "Eleanora Prinsep",
    imageDate: "c. 1862",
    imageCollection: "Cleghorn Collection",
    imageInstitution: "Royal Botanic Garden Edinburgh",
    overlayOpacity: 0.5,
  },
  {
    id: "02-c",
    type: "standard",
    theme: "dark",
    alignment: "left",
    label: "02 — A Tree From the Himalaya",
    body: "British botanists brought it to England in 1822. From there it traveled through the empire's botanical networks to gardens, parks, and estates across the world.",
    image: "/images/deodar-himalaya/herbarium-janaki-1999.jpg",
    imageAlt: "Cedrus deodara — Janaki Ammal, 1999",
    imageAuthor: "Janaki Ammal",
    imageDate: "1999",
    imageCollection: "The Janaki Ammal Herbarium",
    imageInstitution: "Botanical Research Laboratory, Jammu & Kashmir",
    overlayOpacity: 0.55,
  },
  {
    id: "02-d",
    type: "standard",
    theme: "dark",
    alignment: "left",
    label: "02 — A Tree From the Himalaya",
    body: "How it eventually arrived on a street in Altadena is a story about projection, capital, and labor — and about how a tree can carry histories that no single archive holds entirely.",
    image: "/images/deodar-himalaya/usda-olmstead-1896.jpg",
    imageAlt: "Cedrus deodara, Dehradun, India",
    imageAuthor: "F. E. Olmstead",
    imageDate: "1896",
    imageInstitution: "USDA Forest Service",
    overlayOpacity: 0.5,
  },

  // ── Portal: Imagined Altadenas ────────────────────────────────
  {
    id: "portal-imagined-altadenas",
    type: "portal",
    theme: "dark",
    alignment: "left",
    essaySlug: "imagined-altadenas",
  },

  // ── 03 An Imagined Landscape From Italy ──────────────────────
  {
    id: "03-a",
    type: "title-card",
    theme: "light",
    alignment: "left",
    label: "03 — An Imagined Landscape",
    headline: "An Imagined Landscape\nFrom Italy",
    body: "Sometime in the early 1880s, a California real estate developer named John P. Woodbury traveled to Italy and encountered deodar cedars in a park.",
  },
  {
    id: "03-b",
    type: "archive",
    theme: "light",
    alignment: "left",
    label: "03 — An Imagined Landscape",
    body: "The exact location is not recorded in any archive — one of the small ghosts of this story.",
    archiveStatus: "ghost",
    archiveNote: "The exact park where Woodbury encountered deodars is not recorded in any archive we consulted.",
  },
  {
    id: "03-c",
    type: "standard",
    theme: "light",
    alignment: "left",
    label: "03 — An Imagined Landscape",
    body: "Facing those trees from the Himalayas, transplanted into an Italian garden, Woodbury saw something else: a California boulevard, a grand driveway, a mansion at the end of it.",
  },
  {
    id: "03-d",
    type: "quote",
    theme: "light",
    alignment: "left",
    headline: "He wrote to his brother Frederick.\nHe had a vision to transpose.",
    body: "This gesture — imagining an elsewhere onto a landscape already inhabited — runs through Altadena's history.",
  },

  // ── 04 The Seeds, 1883 ────────────────────────────────────────
  {
    id: "04-a",
    type: "title-card",
    theme: "light",
    alignment: "left",
    label: "04 — The Seeds, 1883",
    headline: "The Seeds",
    body: "In 1883, Frederick Woodbury ordered deodar seedlings through the USDA.",
  },
  {
    id: "04-b",
    type: "archive",
    theme: "light",
    alignment: "left",
    label: "04 — The Seeds, 1883",
    body: "The paperwork exists. The correspondence exists. The seeds were ordered, shipped, received.",
    archiveStatus: "confirmed",
    archiveNote: "USDA seed distribution correspondence documented. Frederick Woodbury's house on Madison Avenue, Altadena.",
  },

  // ── Portal: Land and Its Claims ───────────────────────────────
  {
    id: "portal-land-and-claims",
    type: "portal",
    theme: "dark",
    alignment: "left",
    essaySlug: "land-and-claims",
  },

  // ── 05 The Planting, 1885 (same BG = sticky visual) ──────────
  {
    id: "05-a",
    type: "standard",
    theme: "dark",
    alignment: "left",
    label: "05 — The Planting, 1885",
    headline: "In 1885, seedlings were planted along Santa Rosa Avenue.",
    image: "/images/christmas-tree-lane/ctl-usc-1953.webp",
    imageAlt: "Christmas Tree Lane, 1953",
    imageInstitution: "USC Libraries",
    overlayOpacity: 0.58,
  },
  {
    id: "05-b",
    type: "standard",
    theme: "dark",
    alignment: "left",
    label: "05 — The Planting, 1885",
    headline: "Thomas Hoag was named.",
    body: "One foreman. One name. In the written record.",
    image: "/images/christmas-tree-lane/ctl-usc-1953.webp",
    imageAlt: "Christmas Tree Lane, 1953",
    overlayOpacity: 0.65,
  },
  {
    id: "05-c",
    type: "archive",
    theme: "dark",
    alignment: "left",
    label: "05 — The Planting, 1885",
    headline: "The laborers were described only as being\n\"of Chinese and Spanish descent.\"",
    archiveStatus: "partial",
    archiveNote: "The phrase appears in one document. We have found no corroborating record naming any individual worker.",
    image: "/images/christmas-tree-lane/ctl-usc-1953.webp",
    imageAlt: "Christmas Tree Lane, 1953",
    overlayOpacity: 0.72,
  },
  {
    id: "05-d",
    type: "quote",
    theme: "dark",
    alignment: "center",
    headline: "The archive stops there.",
    image: "/images/christmas-tree-lane/ctl-usc-1953.webp",
    imageAlt: "Christmas Tree Lane, 1953",
    overlayOpacity: 0.78,
  },

  // ── Portal: The Sphinx Ranch Journals ────────────────────────
  {
    id: "portal-sphinx-ranch-journals",
    type: "portal",
    theme: "dark",
    alignment: "left",
    essaySlug: "sphinx-ranch-journals",
  },

  // ── 06 The Mansion That Was Never Built ──────────────────────
  {
    id: "06-a",
    type: "title-card",
    theme: "light",
    alignment: "left",
    label: "06 — The Mansion That Was Never Built",
    headline: "The Mansion\nThat Was Never Built",
    body: "Frederick Woodbury acquired 600 acres of foothill land along what is now Santa Rosa Avenue.",
  },
  {
    id: "06-b",
    type: "standard",
    theme: "light",
    alignment: "left",
    label: "06 — The Mansion",
    body: "He planned a grand mansion at the end of the boulevard — the terminal point of the tree-lined approach. The deodar avenue was, in his vision, a driveway at a vast scale.",
  },
  {
    id: "06-c",
    type: "archive",
    theme: "light",
    alignment: "left",
    label: "06 — The Mansion",
    body: "A driveway became a street. A street became a tradition. The mansion was never built.",
    archiveStatus: "ghost",
    archiveNote: "No plans, drawings, or correspondence about the planned mansion have been located.",
  },

  // ── 07 What the Archive Keeps and Erases ─────────────────────
  {
    id: "07-a",
    type: "standard",
    theme: "light",
    alignment: "left",
    label: "07 — What the Archive Keeps",
    body: "The archive did not set out to erase anyone.",
  },
  {
    id: "07-b",
    type: "standard",
    theme: "light",
    alignment: "left",
    label: "07 — What the Archive Keeps",
    body: "It simply recorded what it considered worth keeping. That decision, made a hundred and forty years ago, is still the shape of the silence we encountered.",
  },
  {
    id: "07-c",
    type: "quote",
    theme: "light",
    alignment: "center",
    headline: "The trees were remembered.\nThe workers were not.",
  },
  {
    id: "07-d",
    type: "researcher",
    theme: "light",
    alignment: "left",
    label: "07 — Researcher Note",
    researcherName: "Hugo",
    body: "I was surprised about how a large part of the Altadena Historical Society's archive was about land and ownership. There are plenty of pictures of the ranches, their owners and families — nothing about the Chinese workers. The archival process chose not to record their presence, not out of malice, I think, but out of indifference, which is its own form of violence.",
  },

  // ── Portal: The Black Community and the Archive's Silence ─────
  {
    id: "portal-black-altadena",
    type: "portal",
    theme: "dark",
    alignment: "left",
    essaySlug: "black-altadena-archive-silence",
  },

  // ── 08 The Sphinx Ranch Journals ─────────────────────────────
  {
    id: "08-a",
    type: "title-card",
    theme: "light",
    alignment: "left",
    label: "08 — The Sphinx Ranch Journals",
    headline: "The Sphinx Ranch\nJournals",
    body: "At the Huntington Library, the Sphinx Ranch journals run from 1878 to 1883.",
  },
  {
    id: "08-b",
    type: "standard",
    theme: "light",
    alignment: "left",
    label: "08 — The Sphinx Ranch Journals",
    body: "They document weather, harvest yields, water usage. They record the arrival of goods, the condition of livestock, the names of visitors.",
  },
  {
    id: "08-c",
    type: "quote",
    theme: "light",
    alignment: "left",
    headline: "They do not\nrecord labor.",
  },
  {
    id: "08-d",
    type: "archive",
    theme: "light",
    alignment: "left",
    label: "08 — The Sphinx Ranch Journals",
    archiveStatus: "partial",
    archiveNote: "Sphinx Ranch journals, 1878–1883, Huntington Library. No direct connection to Christmas Tree Lane or the deodar planting confirmed.",
  },

  // ── 09 The Closest Images We Found ───────────────────────────
  {
    id: "09-a",
    type: "title-card",
    theme: "dark",
    alignment: "left",
    label: "09 — The Closest Images We Found",
    headline: "The Closest Images\nWe Found",
    body: "We looked for the closest images we could find to the Chinese laborers who planted these trees.",
    image: "/images/christmas-tree-lane/ctl-daytime-mountains.jpg",
    imageAlt: "Christmas Tree Lane — Santa Rosa Avenue looking north",
    overlayOpacity: 0.8,
  },
  {
    id: "09-b",
    type: "archive",
    theme: "dark",
    alignment: "left",
    label: "09 — The Closest Images We Found",
    body: "Chinese agricultural laborers in the San Gabriel foothills, c. 1885.\nGrape picking, Cranks' Ranch.",
    archiveStatus: "partial",
    archiveNote: "These photographs show Chinese agricultural laborers in the San Gabriel foothills, c. 1885. No direct connection to Christmas Tree Lane or the deodar planting confirmed.",
    image: "/images/christmas-tree-lane/ctl-daytime-mountains.jpg",
    imageAlt: "Christmas Tree Lane — Santa Rosa Avenue",
    overlayOpacity: 0.7,
  },

  // ── Portal: The Closest Images We Found ──────────────────────
  {
    id: "portal-closest-images",
    type: "portal",
    theme: "dark",
    alignment: "left",
    essaySlug: "closest-images",
  },

  // ── 10 The Trees Remain ───────────────────────────────────────
  {
    id: "10-a",
    type: "quote",
    theme: "dark",
    alignment: "center",
    label: "10 — The Trees Remain",
    headline: "The trees remain.",
    image: "/images/christmas-tree-lane/ctl-daytime-mountains.jpg",
    imageAlt: "Christmas Tree Lane — Santa Rosa Avenue",
    overlayOpacity: 0.38,
  },
  {
    id: "10-b",
    type: "standard",
    theme: "dark",
    alignment: "left",
    label: "10 — The Trees Remain",
    body: "They survived the Eaton Fire of January 2025. We drove up Santa Rosa Avenue ten days after the fire. The street was passable. The trees were there.",
    image: "/images/christmas-tree-lane/ctl-usc-1931.webp",
    imageAlt: "Christmas Tree Lane, 1931",
    imageDate: "1931",
    imageInstitution: "USC Libraries",
    overlayOpacity: 0.65,
  },
  {
    id: "10-c",
    type: "archive",
    theme: "dark",
    alignment: "left",
    label: "10 — The Trees Remain",
    archiveStatus: "field-note",
    archiveNote: "Field note, January 2025. Post-fire visit. The street was passable. The trees were there.",
    image: "/images/christmas-tree-lane/ctl-usc-1931.webp",
    imageAlt: "Christmas Tree Lane, 1931",
    overlayOpacity: 0.75,
  },

  // ── Portal: Fire, Water, and the Non-Human Landscape ─────────
  {
    id: "portal-fire-water-landscape",
    type: "portal",
    theme: "dark",
    alignment: "left",
    essaySlug: "fire-water-landscape",
  },

  // ── 11 Our Archive, and Yours to Come ────────────────────────
  {
    id: "11-a",
    type: "title-card",
    theme: "light",
    alignment: "center",
    label: "11 — Our Archive, and Yours to Come",
    headline: "Our Archive,\nand Yours to Come",
  },
  {
    id: "11-b",
    type: "standard",
    theme: "light",
    alignment: "center",
    body: "Many of our questions remain unanswered. Some may have no answers left. But some might — and for those, we might need you.",
  },
  {
    id: "11-c",
    type: "quote",
    theme: "light",
    alignment: "center",
    headline: "Your question is as valid as ours was.",
    body: "Start somewhere small, and follow what nags at you.",
  },

  // ── Portal: Our Experience With the Archive ───────────────────
  {
    id: "portal-archive-process",
    type: "portal",
    theme: "dark",
    alignment: "left",
    essaySlug: "archive-process",
  },
];
