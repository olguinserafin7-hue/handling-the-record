import type { MethodInterludeData } from "../components/MethodInterlude";

export type ArchiveStatus = "ghost" | "confirmed" | "partial" | "field-note";

export interface InlineThreadLink {
  word: string;
  slug: string;
  tooltip?: string;
}

export interface InlineExternalLink {
  word: string;
  href: string;
  ariaLabel?: string;
}

export interface TextBeat {
  id: string;
  type: "text" | "quote" | "archive" | "researcher" | "image";
  label?: string;
  headline?: string;
  body?: string;
  align?: "left" | "center";
  editorial?: boolean;
  inlineThreadLink?: InlineThreadLink;
  inlineExternalLink?: InlineExternalLink;
  archiveStatus?: ArchiveStatus;
  archiveNote?: string;
  researcherName?: string;
  imagePath?: string;
  imageAlt?: string;
  imageCaption?: string;
  imageCredit?: string;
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
  | { kind: "portal"; slug: string }
  | { kind: "pullThread"; slug: string }
  | { kind: "howToRead" }
  | { kind: "interlude"; data: MethodInterludeData };

// ── Chapters ─────────────────────────────────────────────────────────────────

const ctl: Chapter = {
  id: "christmas-tree-lane",
  chapterLabel: "01 — A Street We Did Not Know",
  title: "A Street We Did Not Know",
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
      headline: "We came to this project through a street of trees.",
      body: "Santa Rosa Avenue in Altadena, California. One-half mile of deodar cedars. 135 years old.",
    },
    {
      id: "ctl-2",
      type: "text",
      align: "left",
      body: "In January 2025, the Eaton Fire burned through this neighborhood. The deodars held the line — their canopy remained largely intact, sheltering the community of houses beneath them while structures on the surrounding blocks burned.",
    },
    {
      id: "ctl-3",
      type: "quote",
      align: "left",
      headline: "The trees didn't burn and it's not clear why.",
    },
    {
      id: "ctl-4",
      type: "text",
      align: "left",
      body: "That small, stubborn fact — a street of old trees surviving a catastrophic fire, unexplained — was the beginning of our research.",
    },
  ],
};

const deodar: Chapter = {
  id: "deodar",
  chapterLabel: "02 — Wood of the Gods",
  title: "Wood of the Gods",
  theme: "dark-sticky",
  image: "/images/deodar-himalaya/de-fabeck-deodar-forest.png",
  imageAlt: "Deodar forest in the Himalaya, watercolor by Frederick William Alexander de Fabeck",
  imageCredit: "Frederick William Alexander de Fabeck (1830–1912) — Bengal Rare Books Society of India",
  overlayOpacity: 0.45,
  beats: [
    {
      id: "deodar-1",
      type: "text",
      align: "left",
      headline: "Cedrus deodara.",
      body: "The name is Sanskrit: deva-dāru — wood of the gods. The tree is native to the western Himalaya, from Afghanistan through Pakistan and northern India.",
    },
    {
      id: "deodar-2",
      type: "text",
      align: "left",
      editorial: true,
      inlineThreadLink: {
        word: "Himalayas",
        slug: "the-mountains",
        tooltip: "Follow thread: Mountains",
      },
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
      id: "deodar-pivot",
      type: "text",
      align: "left",
      inlineThreadLink: {
        word: "what already lived here",
        slug: "what-lives-here",
        tooltip: "Follow thread: What Lives Here",
      },
      body: "Before asking how a Himalayan tree arrived on a California street, it is worth asking what already lived here.",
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
  chapterLabel: "03 — A Vision to Transpose",
  title: "A Vision to Transpose",
  theme: "dark-sticky",
  image: "/images/christmas-tree-lane/ctl-scpnb-martin-touring-car.webp",
  imageAlt:
    "An open touring car with several passengers paused on Christmas Tree Lane, framed by two unbroken walls of mature deodar cedars that recede into the distance toward the San Gabriel foothills.",
  imageCredit:
    "Frederick W. Martin — Security Pacific National Bank Collection",
  overlayOpacity: 0.45,
  beats: [
    {
      id: "imagined-1",
      type: "text",
      align: "left",
      headline: "Sometime in the early 1880s, California real estate developer John P. Woodbury traveled to Italy and encountered deodar cedars in a park.",
      body: "The exact location is not recorded in any archive — one of the small ghosts of this story. What we know is that some of the oldest deodars still standing in Italy grow in the Parco di Pratolino near Florence and at Villa Mattioli in Lesmo, Lombardy. We have photographs of both. We do not know whether these were the trees Woodbury saw.",
    },
    {
      id: "imagined-2",
      type: "text",
      align: "left",
      body: "What matters is the act of projection. Facing trees from the Himalayas, transplanted into an Italian garden, Woodbury imagined something else: a California boulevard, a grand driveway, and a mansion at the end of it. He wrote to his brother Frederick. He had a vision to transpose.",
    },
    {
      id: "imagined-3",
      type: "quote",
      align: "left",
      headline: "This gesture — imagining an elsewhere onto a landscape already inhabited — runs through Altadena's history.",
    },
  ],
};

const seeds: Chapter = {
  id: "seeds-1883",
  chapterLabel: "04 — The Seeds Arrive",
  title: "The Seeds Arrive",
  theme: "dark-sticky",
  image: "/images/seeds/woodbury-house-1883.webp",
  imageAlt: "Frederick Woodbury's house, exterior looking northeast",
  imageCredit:
    "Frederick Woodbury's house, exterior looking northeast, c. 1883",
  overlayOpacity: 0.55,
  beats: [
    {
      id: "seeds-1",
      type: "text",
      align: "left",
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
      id: "seeds-water-pivot",
      type: "text",
      align: "left",
      inlineThreadLink: {
        word: "irrigation channels",
        slug: "water-and-mud",
        tooltip: "Follow thread: Water and Mud",
      },
      body: "The seedlings could not survive on vision alone. To sustain deodars from the well-watered slopes of the Himalayas in the dry San Gabriel foothills, the Woodbury brothers depended on irrigation channels and water infrastructure already reshaping the alluvial fan.",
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
  chapterLabel: "09 — The Labor the Archive Failed to Hold",
  title: "The Labor the Archive Failed to Hold",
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
      headline: "In 1885, the deodars were planted along Santa Rosa Avenue.",
    },
    {
      id: "planting-2",
      type: "text",
      align: "left",
      body: "The foreman was named.\nThe landowners were named.\nThe property was documented, deed by deed.",
    },
    {
      id: "planting-3",
      type: "quote",
      align: "center",
      headline: "The laborers were not.",
    },
    {
      id: "planting-4",
      type: "archive",
      archiveStatus: "partial",
      archiveNote:
        "They appear only once, described as being \"of Chinese and Spanish descent.\" No individual worker is named in any archive we consulted.",
    },
    {
      id: "planting-5",
      type: "text",
      align: "left",
      body: "No names.\nNo photographs.\nNo wage records.\nNo full account.",
    },
    {
      id: "planting-6",
      type: "quote",
      align: "center",
      headline: "The trees were remembered.\nThe workers were not.",
    },
  ],
};

const mansion: Chapter = {
  id: "mansion",
  chapterLabel: "05 — A Driveway to Nowhere",
  title: "A Driveway to Nowhere",
  theme: "dark-sticky",
  image: "/images/christmas-tree-lane/santa-rosa-postcard-ppl.webp",
  imageAlt:
    "Hand-tinted postcard, Santa Rosa Avenue, Altadena — the avenue of deodar cedars in full canopy with the San Gabriel Mountains in the distance and an early automobile on the road.",
  imageCredit: "Pasadena Public Library — Santa Rosa Avenue postcard",
  overlayOpacity: 0.4,
  beats: [
    {
      id: "mansion-1",
      type: "text",
      align: "left",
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
  chapterLabel: "06 — What the Archive Keeps",
  title: "What the Archive Keeps",
  theme: "dark-sticky",
  image: "/images/archive-keeps/ctl-spnb-night.png",
  imageAlt:
    "Christmas Tree Lane, Altadena at night — two illuminated deodars glow above the road as long-exposure light trails curve through the dark.",
  imageCredit:
    "Christmas Tree Lane, Altadena — Security Pacific National Bank Collection — c. 1930.",
  overlayOpacity: 0.35,
  beats: [
    {
      id: "archive-1",
      type: "text",
      align: "left",
      headline: "The trees had a story, and the story had a gap in it.",
      body: "We knew who had the vision \u2014 Woodbury, Italy, the seeds. We knew who threw the switch every Christmas. What we did not know was who had done the actual work of putting these trees in the ground, and the not-knowing nagged at us.",
    },
    {
      id: "archive-2",
      type: "text",
      align: "left",
      body: "We went looking for the people who planted the deodars, and what we found first was their absence.",
    },
    {
      id: "archive-3",
      type: "text",
      align: "left",
      body: "At the Altadena Historical Society, the shelves hold a history of the \u201cGolden Years\u201d of Altadena. The story begins with the Spanish rancho, as if it all began there. Then come property maps, subdivision plans, portraits of landowners, ranch houses, family interiors, and Christmas ceremonies.",
      inlineExternalLink: {
        word: "Altadena Historical Society",
        href: "https://www.altadenahistoricalsociety.org/",
        ariaLabel: "Altadena Historical Society website",
      },
    },
    {
      id: "archive-5",
      type: "text",
      align: "left",
      body: "The laborers appear once, in a passing clause, and then vanish.",
    },
    {
      id: "archive-7",
      type: "text",
      align: "left",
      body: "What was documented instead were the rooms of the people who held title \u2014 dining tables set for Christmas, garlanded chandeliers, front-step portraits of the families who lived there. The archive did not set out to erase anyone. It simply recorded what it considered worth keeping. That decision, made more than a century ago through ordinary acts of documentation and non-documentation, is still the shape of the silence we encountered.",
    },
    {
      id: "archive-9",
      type: "quote",
      align: "center",
      headline:
        "The record-keeping was thorough about property.\nIt was indifferent to labor.",
    },
    {
      id: "archive-10",
      type: "text",
      align: "left",
      body: "What surprised us was how much of the Altadena Historical Society archive was about land and ownership. There were photographs of ranches, owners, and families, but almost nothing about the Chinese workers. The archival process did not record their presence \u2014 not necessarily out of malice, but out of indifference, which is its own form of violence.",
    },
  ],
};

const sphinx: Chapter = {
  id: "sphinx-ranch",
  chapterLabel: "07 — A Nearby Trace",
  title: "A Nearby Trace",
  theme: "dark-sticky",
  image: "/images/sphinx-ranch/sphinx-ranch-spnb.jpg",
  imageAlt:
    "Open meadow at Sphinx Ranch, Altadena — eucalyptus and oak frame a long clearing with the San Gabriel foothills rising in the distance.",
  imageCredit: "Security Pacific National Bank Collection",
  overlayOpacity: 0.45,
  beats: [
    {
      id: "sphinx-1",
      type: "text",
      align: "left",
      headline: "At the Huntington Library, the Sphinx Ranch journals run from 1878 to 1883.",
      body: "They belong to the collection of Benjamin Eaton — whose name now marks the fire that burned through Altadena in January 2025.",
      inlineThreadLink: {
        word: "Sphinx Ranch journals",
        slug: "sphinx-ranch-journals",
        tooltip: "Open the Sphinx Ranch journals subthread",
      },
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
      headline: "They name no one who works.",
    },
    {
      id: "sphinx-4",
      type: "archive",
      archiveStatus: "partial",
      archiveNote:
        "Sphinx Ranch journals, 1878–1883, Huntington Library. No direct connection to Christmas Tree Lane confirmed. On a handful of lines the journals note the presence of \u201CChinamen\u201D at work in the same period and landscape, but no worker is ever named.",
    },
    {
      id: "sphinx-5",
      type: "text",
      align: "left",
      body: "The absence is consistent. The journals record everything the owner considered worth recording. The people whose labor produced the harvest, the water, the cleared ground appear only as a category — never as a name. We came hoping for a name. We found a picture of how the archive works instead.",
    },
  ],
};

const closest: Chapter = {
  id: "closest-images",
  chapterLabel: "08 — The Closest Traces",
  title: "The Closest Traces",
  theme: "dark-sticky",
  image: "/images/fair-oaks/fair-oaks-chinese-cyanotype.png",
  imageAlt:
    "Fair Oaks Ranch cyanotype — a Chinese man stands before an adobe house under a large oak tree, blue-toned reproduction from the Crank papers.",
  imageCredit:
    "Fair Oaks Ranch — Chinese man before adobe house. Cyanotype reproduction from the Crank papers; original print dated 1894, with notes added in 1936.",
  overlayOpacity: 0.35,
  beats: [
    {
      id: "closest-1",
      type: "text",
      align: "left",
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
      inlineThreadLink: {
        word: "closest images",
        slug: "closest-images",
        tooltip: "Open The Closest Images We Found subthread",
      },
    },
  ],
};

const trees: Chapter = {
  id: "trees-remain",
  chapterLabel: "10 — The Trees Remain",
  title: "The Trees Remain",
  theme: "dark-sticky",
  image: "/images/ctl-night/crowd-eaton-fire.webp",
  imageAlt:
    "Crowd gathered beneath the deodars on Christmas Tree Lane, Altadena, after the Eaton Fire — colored lights overhead, people filling the street, phones raised toward the canopy.",
  imageCredit: "Los Angeles Times",
  overlayOpacity: 0.5,
  beats: [
    {
      id: "trees-1",
      type: "quote",
      align: "center",
      headline: "The trees remain.",
    },
    {
      id: "trees-2",
      type: "text",
      align: "left",
      body: "They survived the Eaton Fire of January 2025 — and the houses beneath them did too. While structures on the surrounding blocks were left in various states of ruin, the deodar canopy held, and the community along Santa Rosa Avenue was sheltered beneath it.",
      inlineThreadLink: {
        word: "Eaton Fire",
        slug: "fire",
        tooltip: "Open the Fire subthread",
      },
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
  chapterLabel: "11 — The Archive Is Unfinished",
  title: "The Archive Is Unfinished",
  theme: "light",
  beats: [
    {
      id: "outro-1",
      type: "text",
      align: "center",
      headline: "Many of our questions remain unanswered.",
      body: "Some may have no answers left. Some might — and for those, we might need you.",
    },
    {
      id: "outro-2",
      type: "quote",
      align: "center",
      headline: "Your question is as valid as ours was.\nStart somewhere small, and follow what nags at you.",
    },
  ],
};

// ── Story sequence ────────────────────────────────────────────────────────────

export const storyItems: StoryItem[] = [
  // ACT I — THE STREET AND THE TREE
  { kind: "howToRead" },
  { kind: "chapter", data: ctl },
  {
    kind: "interlude",
    data: {
      layout: "A",
      title: "Start Somewhere Small",
      fromNotebook: "From Serafin's archive notebook",
      body: "This project began with a small question, not a finished argument. Christmas Tree Lane was familiar enough to notice and strange enough to keep asking about: why did these trees survive, and who planted them?",
      archiveMove:
        "Choose one ordinary thing in your own neighborhood — a street, tree, sign, building, or name — and ask what record might exist for it.",
      whatWeNoticed:
        "A small question can open onto land, labor, memory, and absence.",
    },
  },
  { kind: "chapter", data: deodar },

  // ACT II — FOLLOWING THE THREAD BACKWARD
  { kind: "chapter", data: imagined },
  {
    kind: "interlude",
    data: {
      layout: "A",
      title: "Follow a Thread",
      fromNotebook: "From Isabel's archive notebook",
      body: "Some sources did not answer the original question directly. They opened sideways. Zane Grey, Octavia Butler, and Martine Syms showed us that Altadena was not only recorded; it was also imagined, rewritten, and projected into other futures.",
      archiveMove:
        "When a source surprises you, do not treat it as a distraction immediately. Ask what new thread it opens and whether that thread changes the story you thought you were telling.",
      whatWeNoticed:
        "Following a thread can reveal how a place is made through fiction, image, memory, and projection.",
    },
  },
  { kind: "pullThread", slug: "imagined-altadenas" },
  { kind: "chapter", data: seeds },
  {
    kind: "interlude",
    data: {
      layout: "A",
      title: "Read the Land Record",
      fromNotebook: "From Evan's archive notebook",
      body: "Maps, deeds, surveys, auction notices, and property records can look neutral. But they often reveal how land was made legible to ownership while prior claims, labor, and displacement were pushed out of view.",
      archiveMove:
        "Find one map, deed, sale notice, or property record. Ask what it names, what it measures, what it sells, and who disappears inside its categories.",
      whatWeNoticed:
        "The land record often preserves ownership more clearly than presence.",
    },
  },
  { kind: "pullThread", slug: "land-and-claims" },

  // ACT III — THE ARCHIVE AT WORK
  { kind: "chapter", data: mansion },
  { kind: "chapter", data: archiveChapter },
  {
    kind: "interlude",
    data: {
      layout: "A",
      title: "What the Archives Make Visible",
      fromNotebook: "From Hugo's archive notebook",
      body: "At the Altadena Historical Society, much of what appeared quickly was about land and ownership: ranches, owners, families, interiors, and property. The Chinese workers were almost nowhere. The archives did not feel empty. They felt full of certain things, and silent about others.",
      archiveMove:
        "Before asking only what you found, ask what was easy to find. Then ask what took longer, what appeared once, and what never appeared at all.",
      whatWeNoticed:
        "Absence is not always blank. Sometimes it has the shape of what an archive was built to keep.",
    },
  },
  { kind: "pullThread", slug: "black-community-archive-silence" },

  // ACT IV — THE PARTIAL TRACES
  { kind: "chapter", data: sphinx },
  {
    kind: "interlude",
    data: {
      layout: "A",
      title: "Handle the Record",
      fromNotebook: "From Sarahy's archive notebook",
      body: "At the Huntington, the Sphinx Ranch journals were not just information. They were physical objects: rough paper, difficult handwriting, fragile pages, and traces that had survived without becoming easy to read.",
      archiveMove:
        "When you encounter a document, record more than its content. Notice the paper, handwriting, folder title, box label, damage, restrictions, and the difficulty of reading it.",
      whatWeNoticed:
        "Handling the record changed the question. The archive was no longer only a source; it was part of the story.",
    },
  },
  { kind: "chapter", data: closest },
  { kind: "pullThread", slug: "the-work-of-looking" },

  // ACT V — THE LABOR GAP AT THE HINGE
  { kind: "chapter", data: planting },

  // ACT VI — THE UNFINISHED ARCHIVE
  { kind: "chapter", data: trees },
  { kind: "chapter", data: outro },
  {
    kind: "interlude",
    data: {
      layout: "A",
      anchorId: "what-stayed-with-you",
      title: "What Stayed With You",
      fromNotebook: "From Serafin's archive notebook",
      body: "By this point, the record has moved through trees, maps, seeds, names, absences, journals, photographs, fire, and return. Some words begin to repeat because they hold the structure of the story: deodar, Woodbury, Hoag, Sphinx Ranch, Lake Avenue, redlining, labor, absence.",
      archiveMove:
        "Before leaving the archive, gather the terms that stayed with you. A clue is another kind of trace: partial, indirect, waiting to be completed.",
      cta: {
        label: "Open Clues from the Record →",
        href: "/clues-from-the-record",
      },
      whatWeNoticed:
        "The words a reader remembers are part of the record the project leaves behind.",
    },
  },
  {
    kind: "interlude",
    data: {
      layout: "A",
      anchorId: "archive-unfinished",
      title: "The Archive Is Unfinished",
      fromNotebook: "From our shared notebook",
      body: "Our project began with a tree and a question. It led us to more questions than answers. The archives remain unfinished because records live outside institutions too — in families, memories, photographs, letters, and stories.",
      archiveMove:
        "Ask what record you might add: a photograph, a memory, a name, a correction, a story, or a question someone else should follow.",
      whatWeNoticed:
        "An unfinished archive is not a failure. It is an invitation.",
    },
  },
];
