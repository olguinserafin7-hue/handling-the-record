export type ArchiveStatus = "ghost" | "confirmed" | "partial" | "field-note";

export interface TextBeat {
  id: string;
  type: "text" | "quote" | "archive" | "researcher";
  label?: string;
  headline?: string;
  body?: string;
  align?: "left" | "center";
  archiveStatus?: ArchiveStatus;
  archiveNote?: string;
  researcherName?: string;
}

export interface Chapter {
  id: string;
  chapterLabel: string;
  title: string;
  theme: "dark-sticky" | "light";
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  overlayOpacity?: number;
  beats: TextBeat[];
}

export type StoryItem =
  | { kind: "chapter"; data: Chapter }
  | { kind: "portal"; slug: string };

// ── Chapters ─────────────────────────────────────────────────────────────────

const thesis: Chapter = {
  id: "thesis",
  chapterLabel: "",
  title: "Thesis",
  theme: "light",
  beats: [
    {
      id: "thesis-1",
      type: "quote",
      align: "center",
      headline: "The trees were remembered.\nThe workers were not.",
    },
    {
      id: "thesis-2",
      type: "text",
      align: "center",
      body: "We entered the archive through a street lined with surviving deodars. We left with a set of questions about land, labor, memory, and the people the archive barely recorded.",
    },
    {
      id: "thesis-3",
      type: "text",
      align: "center",
      label: "00 — Ten Weeks of Archives",
      body: "A project by the UCLA Urban Humanities Initiative and cityLAB, Spring 2026.\nEvan Eshel · Isabel Filson · Hugo Fortin · Serafin Olguin · Sarahy Torres",
    },
  ],
};

const ctl: Chapter = {
  id: "christmas-tree-lane",
  chapterLabel: "01 — Christmas Tree Lane",
  title: "Christmas Tree Lane",
  theme: "dark-sticky",
  image: "/images/christmas-tree-lane/ctl-daytime-mountains.jpg",
  imageAlt: "Christmas Tree Lane — Santa Rosa Avenue looking north",
  imageCredit: "Security Pacific National Bank Collection — Los Angeles Public Library",
  overlayOpacity: 0.5,
  beats: [
    {
      id: "ctl-1",
      type: "text",
      align: "left",
      label: "01 — Christmas Tree Lane",
      headline: "We came to this project through a street of trees.",
      body: "Santa Rosa Avenue in Altadena, California. One-half mile of deodar cedars. 135 years old.",
    },
    {
      id: "ctl-2",
      type: "text",
      align: "left",
      body: "In January 2025, the Eaton Fire burned through this neighborhood. When we drove up the avenue ten days later, the deodars were still standing.",
    },
    {
      id: "ctl-3",
      type: "quote",
      align: "left",
      headline: "The head of the Christmas Tree Lane Association said simply: \"The trees didn't burn and it's not clear why.\"",
    },
    {
      id: "ctl-4",
      type: "text",
      align: "left",
      body: "That small, stubborn fact — a street of old trees surviving a catastrophic fire, unexplained — was the beginning of our research.",
    },
    {
      id: "ctl-5",
      type: "archive",
      archiveStatus: "partial",
      archiveNote:
        "The deodars were planted in 1885, according to documents in the Altadena Historical Society archive. The document names one foreman. It refers to the laborers only as being \"of Chinese and Spanish descent.\" No individual worker is named.",
    },
    {
      id: "ctl-6",
      type: "quote",
      align: "center",
      headline: "The trees were photographed,\ncelebrated, and remembered.\nThe people who planted them\nwere not.",
    },
  ],
};

const deodar: Chapter = {
  id: "deodar",
  chapterLabel: "02 — A Tree From the Himalaya",
  title: "A Tree From the Himalaya",
  theme: "dark-sticky",
  image: "/images/deodar-himalaya/illustration-de-fabeck-1864.jpeg",
  imageAlt: "Botanical illustration of deodar trees in the Himalaya, 1864",
  imageCredit: "Frederick William Alexander de Fabeck — Bengal Rare Books Society of India — 1864",
  overlayOpacity: 0.45,
  beats: [
    {
      id: "deodar-1",
      type: "text",
      align: "left",
      label: "02 — A Tree From the Himalaya",
      headline: "Cedrus deodara.",
      body: "The name is Sanskrit: deva-dāru — wood of the gods. The tree is native to the western Himalaya, from Afghanistan through Pakistan and northern India.",
    },
    {
      id: "deodar-2",
      type: "text",
      align: "left",
      body: "European botanists arrived in the Himalayas in the early nineteenth century and found a tree already named, already sacred, already known. They gave it a Latin classification and preserved the original word inside it — and all its poetry.",
    },
    {
      id: "deodar-3",
      type: "text",
      align: "left",
      body: "British botanists brought specimens to England in 1822. From there it traveled through the empire's botanical networks — to gardens, parks, and estates across the world. It became fashionable in European landscaping before it became an Altadena landmark.",
    },
    {
      id: "deodar-4",
      type: "archive",
      archiveStatus: "confirmed",
      archiveNote:
        "USDA seed distribution records document the transfer of Cedrus deodara through federal horticultural networks in the 1880s. The same network moved seeds and seedlings across the continent, facilitating settler-colonial agricultural transformation.",
    },
    {
      id: "deodar-5",
      type: "text",
      align: "left",
      body: "How it eventually arrived on a street in Altadena is a story about projection, capital, and labor — and about how a tree can carry histories that no single archive holds entirely.",
    },
  ],
};

const imagined: Chapter = {
  id: "imagined-landscape",
  chapterLabel: "03 — An Imagined Landscape From Italy",
  title: "An Imagined Landscape From Italy",
  theme: "light",
  beats: [
    {
      id: "imagined-1",
      type: "text",
      align: "left",
      label: "03 — An Imagined Landscape",
      headline: "Sometime in the early 1880s, a California real estate developer named John P. Woodbury traveled to Italy.",
      body: "He encountered deodar cedars in a park — transplanted from the Himalaya into a Mediterranean garden — and saw something else entirely: a California boulevard.",
    },
    {
      id: "imagined-2",
      type: "archive",
      archiveStatus: "ghost",
      archiveNote:
        "The exact park where Woodbury encountered deodars is not recorded in any archive we consulted. This small lacuna — one imagination, one tree, one moment — stands at the origin of the entire story.",
    },
    {
      id: "imagined-3",
      type: "text",
      align: "left",
      body: "Facing those trees from the Himalayas, transplanted into an Italian garden, Woodbury saw a grand driveway, a mansion at the end of it, an approach worthy of his California ambitions. He wrote to his brother Frederick. He had a vision to transpose.",
    },
    {
      id: "imagined-4",
      type: "quote",
      align: "left",
      headline: "This gesture — imagining an elsewhere onto a landscape already inhabited — runs through Altadena's history.",
    },
    {
      id: "imagined-5",
      type: "text",
      align: "left",
      body: "Zane Grey imagined Altadena as a frontier proving ground. Octavia Butler imagined it as the last surviving neighborhood. Real estate developers imagined it as Italian hillside or Swiss Alps. Each imagination required labor that the imagined landscape didn't include.",
    },
  ],
};

const seeds: Chapter = {
  id: "seeds-1883",
  chapterLabel: "04 — The Seeds, 1883",
  title: "The Seeds, 1883",
  theme: "light",
  beats: [
    {
      id: "seeds-1",
      type: "text",
      align: "left",
      label: "04 — The Seeds, 1883",
      headline: "In 1883, Frederick Woodbury ordered deodar seedlings through the USDA.",
      body: "The paperwork exists. The correspondence exists. The seeds were ordered, shipped, germinated, and grown into seedlings over two years.",
    },
    {
      id: "seeds-2",
      type: "archive",
      archiveStatus: "confirmed",
      archiveNote:
        "USDA seed distribution correspondence documented. Frederick Woodbury's house on Madison Avenue, Altadena. Order confirmed via Altadena Historical Society records.",
    },
    {
      id: "seeds-3",
      type: "text",
      align: "left",
      body: "The seeds traveled through a federal network designed to facilitate something very specific: the transformation of land into productive American property. The USDA's horticultural programs were instruments of settler colonialism — tools for reshaping a landscape according to what it could be made to produce.",
    },
    {
      id: "seeds-4",
      type: "text",
      align: "left",
      body: "The seeds arrived in Altadena. Two years of germination and tending. Seedlings. Then, in 1885, planting.",
    },
  ],
};

const planting: Chapter = {
  id: "planting-1885",
  chapterLabel: "05 — The Planting, 1885",
  title: "The Planting, 1885",
  theme: "dark-sticky",
  image: "/images/christmas-tree-lane/ctl-usc-1953.webp",
  imageAlt: "Christmas Tree Lane, 1953",
  imageCredit: "USC Libraries — 1953",
  overlayOpacity: 0.62,
  beats: [
    {
      id: "planting-1",
      type: "text",
      align: "left",
      label: "05 — The Planting, 1885",
      headline: "In 1885, seedlings were planted along Santa Rosa Avenue.",
      body: "One hundred and thirty-five deodar cedars. Half a mile of trees.",
    },
    {
      id: "planting-2",
      type: "text",
      align: "left",
      body: "The foreman's name was Thomas Hoag.\nThe landowners were named.\nThe property was documented, deed by deed.",
    },
    {
      id: "planting-3",
      type: "archive",
      archiveStatus: "partial",
      archiveNote:
        "The laborers were described only as being \"of Chinese and Spanish descent.\" The phrase appears in one document. No individual worker is named in any archive we consulted.",
    },
    {
      id: "planting-4",
      type: "text",
      align: "left",
      body: "No names.\nNo photographs.\nNo wage records.\nNo full account.",
    },
    {
      id: "planting-5",
      type: "text",
      align: "left",
      body: "Chinese laborers were documented throughout the San Gabriel foothills in the 1880s — in census records, newspaper accounts, ranch correspondence. We know they were present in this landscape. We cannot name the individuals who planted these specific trees.",
    },
    {
      id: "planting-6",
      type: "quote",
      align: "center",
      headline: "The archive stops there.",
    },
  ],
};

const mansion: Chapter = {
  id: "mansion",
  chapterLabel: "06 — The Mansion That Was Never Built",
  title: "The Mansion That Was Never Built",
  theme: "light",
  beats: [
    {
      id: "mansion-1",
      type: "text",
      align: "left",
      label: "06 — The Mansion",
      headline: "Frederick Woodbury acquired 600 acres of foothill land along what is now Santa Rosa Avenue.",
      body: "The plan was a grand mansion at the northern end — the terminal point of the deodar avenue, which was, in his vision, a driveway at a vast scale.",
    },
    {
      id: "mansion-2",
      type: "archive",
      archiveStatus: "ghost",
      archiveNote:
        "No plans, drawings, or correspondence about the planned mansion have been located in any archive. The vision left no trace except the trees.",
    },
    {
      id: "mansion-3",
      type: "text",
      align: "left",
      body: "The mansion was never built. Woodbury's real estate ambitions didn't survive the economic downturns of the 1890s. The driveway became a public street. The street became a tradition. The tradition is still there, a century and a half later — outlasting the plan that produced it.",
    },
  ],
};

const archiveChapter: Chapter = {
  id: "archive-keeps-erases",
  chapterLabel: "07 — What the Archive Keeps and Erases",
  title: "What the Archive Keeps and Erases",
  theme: "light",
  beats: [
    {
      id: "archive-1",
      type: "text",
      align: "left",
      label: "07 — What the Archive Keeps",
      body: "The archive of Christmas Tree Lane is rich. Postcards, newspaper photographs, family pictures from holiday light displays, real estate promotional materials, civic celebration records, ceremony documentation stretching across 140 years.",
    },
    {
      id: "archive-2",
      type: "text",
      align: "left",
      body: "The archive does not include the laborers who planted the trees. Not their names. Not their photographs. Not their wages. Not any account of their experience of the work.",
    },
    {
      id: "archive-3",
      type: "quote",
      align: "center",
      headline: "The archive did not set out to erase anyone.\nIt simply recorded what it considered worth keeping.",
    },
    {
      id: "archive-4",
      type: "text",
      align: "left",
      body: "That decision — made a hundred and forty years ago, in the ordinary acts of documentation and non-documentation — is still the shape of the silence we encountered. The record-keeping was thorough about property. It was indifferent to labor.",
    },
    {
      id: "archive-5",
      type: "researcher",
      researcherName: "Hugo",
      body: "I was surprised about how a large part of the Altadena Historical Society's archive was about land and ownership. There are plenty of pictures of the ranches, their owners and families — nothing about the Chinese workers. The archival process chose not to record their presence, not out of malice, I think, but out of indifference, which is its own form of violence.",
    },
  ],
};

const sphinx: Chapter = {
  id: "sphinx-ranch",
  chapterLabel: "08 — The Sphinx Ranch Journals",
  title: "The Sphinx Ranch Journals",
  theme: "light",
  beats: [
    {
      id: "sphinx-1",
      type: "text",
      align: "left",
      label: "08 — The Sphinx Ranch Journals",
      headline: "At the Huntington Library, the Sphinx Ranch journals run from 1878 to 1883.",
      body: "They belong to the collection of Benjamin Eaton — whose name now marks the fire that burned through Altadena in January 2025.",
    },
    {
      id: "sphinx-2",
      type: "text",
      align: "left",
      body: "The journals are meticulous. Weather conditions daily. Rainfall amounts. Harvest yields. Equipment purchases. Water usage. Visitors' names. Livestock conditions. Inventories of tools.",
    },
    {
      id: "sphinx-3",
      type: "quote",
      align: "left",
      headline: "They do not record labor.",
    },
    {
      id: "sphinx-4",
      type: "archive",
      archiveStatus: "partial",
      archiveNote:
        "Sphinx Ranch journals, 1878–1883, Huntington Library. No direct connection to Christmas Tree Lane confirmed. The journals document adjacent operations but name no workers.",
    },
    {
      id: "sphinx-5",
      type: "text",
      align: "left",
      body: "The absence is consistent. The journals record everything the owner considered worth recording. Labor was not among those things. We came hoping for a name. We found a picture of how the archive works instead.",
    },
  ],
};

const closest: Chapter = {
  id: "closest-images",
  chapterLabel: "09 — The Closest Images We Found",
  title: "The Closest Images We Found",
  theme: "dark-sticky",
  image: "/images/christmas-tree-lane/ctl-daytime-mountains.jpg",
  imageAlt: "Christmas Tree Lane looking north toward the San Gabriel Mountains",
  imageCredit: "Security Pacific National Bank Collection — Los Angeles Public Library",
  overlayOpacity: 0.68,
  beats: [
    {
      id: "closest-1",
      type: "text",
      align: "left",
      label: "09 — The Closest Images We Found",
      headline: "We did not find photographs of the workers who planted the deodars.",
      body: "No such photographs appear to exist in any archive we consulted.",
    },
    {
      id: "closest-2",
      type: "text",
      align: "left",
      body: "We looked for the closest images we could find. Chinese agricultural laborers in the San Gabriel foothills, around 1885. Grape picking at foothill ranches. Photographs from roughly the same period, the same region, the same kind of work.",
    },
    {
      id: "closest-3",
      type: "archive",
      archiveStatus: "partial",
      archiveNote:
        "These photographs show Chinese agricultural laborers in the San Gabriel foothills, c. 1885. No direct connection to Christmas Tree Lane confirmed. They document presence, not this specific event.",
    },
    {
      id: "closest-4",
      type: "quote",
      align: "center",
      headline: "We looked for the closest images we could find.\nWe wanted to see.\nWe could not.\nWe found something near to the thing instead.",
    },
  ],
};

const trees: Chapter = {
  id: "trees-remain",
  chapterLabel: "10 — The Trees Remain",
  title: "The Trees Remain",
  theme: "dark-sticky",
  image: "/images/christmas-tree-lane/ctl-usc-1931.webp",
  imageAlt: "Christmas Tree Lane, 1931",
  imageCredit: "USC Libraries — 1931",
  overlayOpacity: 0.42,
  beats: [
    {
      id: "trees-1",
      type: "quote",
      align: "center",
      label: "10 — The Trees Remain",
      headline: "The trees remain.",
    },
    {
      id: "trees-2",
      type: "text",
      align: "left",
      body: "They survived the Eaton Fire of January 2025. We drove up Santa Rosa Avenue ten days after. The street was passable. The structures around it were in various states of ruin. The deodars were there.",
    },
    {
      id: "trees-3",
      type: "archive",
      archiveStatus: "field-note",
      archiveNote:
        "Field note, January 2025. Post-fire visit. The canopy was largely intact. The head of the Christmas Tree Lane Association said the trees hadn't burned and it wasn't clear why.",
    },
    {
      id: "trees-4",
      type: "text",
      align: "left",
      body: "Cedrus deodara evolved in a landscape with periodic fire. Its thick bark and deep roots are adapted to outlast surface fires. The tree was selected from one fire-ecology and planted into another — without anyone planning it, the adaptation traveled with the tree.",
    },
    {
      id: "trees-5",
      type: "text",
      align: "left",
      body: "The trees hold a different kind of archive. Their rings record droughts, wet years, cold snaps — 140 years of the San Gabriel foothill climate, preserved without anyone deciding what to keep. No one selected which years mattered.",
    },
  ],
};

const outro: Chapter = {
  id: "our-archive",
  chapterLabel: "11 — Our Archive, and Yours to Come",
  title: "Our Archive, and Yours to Come",
  theme: "light",
  beats: [
    {
      id: "outro-1",
      type: "text",
      align: "center",
      label: "11 — Our Archive",
      headline: "Many of our questions remain unanswered.",
      body: "Some may have no answers left. Some might — and for those, we might need you.",
    },
    {
      id: "outro-2",
      type: "text",
      align: "center",
      body: "If you have photographs, letters, or memories of the Chinese or Spanish labor communities of the San Gabriel foothills in the 1880s, they matter.\n\nIf you have documents about the Black community of Altadena, they matter.\n\nIf you have anything that belongs in this archive and isn't yet there, we want to hear from you.",
    },
    {
      id: "outro-3",
      type: "quote",
      align: "center",
      headline: "Your question is as valid as ours was.\nStart somewhere small, and follow what nags at you.",
    },
  ],
};

// ── Story sequence ────────────────────────────────────────────────────────────

export const storyItems: StoryItem[] = [
  { kind: "chapter", data: thesis },
  { kind: "chapter", data: ctl },
  { kind: "chapter", data: deodar },
  { kind: "portal", slug: "the-mountains" },
  { kind: "portal", slug: "plants-that-were-there-first" },
  { kind: "chapter", data: imagined },
  { kind: "portal", slug: "imagined-altadenas" },
  { kind: "chapter", data: seeds },
  { kind: "portal", slug: "land-and-claims" },
  { kind: "chapter", data: planting },
  { kind: "chapter", data: mansion },
  { kind: "chapter", data: archiveChapter },
  { kind: "portal", slug: "black-community-archive-silence" },
  { kind: "chapter", data: sphinx },
  { kind: "chapter", data: closest },
  { kind: "chapter", data: trees },
  { kind: "portal", slug: "fire-water-foothills" },
  { kind: "chapter", data: outro },
  { kind: "portal", slug: "archive-process" },
];
