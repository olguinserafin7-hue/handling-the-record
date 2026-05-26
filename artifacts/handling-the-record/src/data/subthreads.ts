export type SubthreadSectionType =
  | "text"
  | "pull-quote"
  | "image"
  | "archive-note"
  | "researcher"
  | "heading"
  | "book-covers"
  | "pdf-gallery";

export interface PdfGalleryItem {
  title: string;
  dateRange?: string;
  caption: string;
  src: string;
  label?: string;
}

export interface BookCover {
  src: string;
  title: string;
}

export type ArchiveStatus = "ghost" | "confirmed" | "partial" | "field-note";

export interface InlineExternalLink {
  word: string;
  href: string;
  ariaLabel?: string;
}

export interface SubthreadSection {
  type: SubthreadSectionType;
  content?: string;
  quote?: string;
  attribution?: string;
  imagePath?: string;
  imageCaption?: string;
  imageAuthor?: string;
  imageDate?: string;
  imageInstitution?: string;
  archiveStatus?: ArchiveStatus;
  archiveNote?: string;
  researcherName?: string;
  inlineExternalLink?: InlineExternalLink;
  inlineExternalLinks?: InlineExternalLink[];
  bookCovers?: BookCover[];
  pdfItems?: PdfGalleryItem[];
}

export interface Subthread {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  threadLabel: string;
  summary: string;
  category?: string;
  status?: "in-preparation";
  openingImage?: string;
  openingImageCaption?: string;
  openingImageAuthor?: string;
  openingImageDate?: string;
  openingImageInstitution?: string;
  portalImage?: string;
  portalSummary?: string;
  sections: SubthreadSection[];
}

const workOfLooking: Subthread = {
  id: "the-work-of-looking",
  slug: "the-work-of-looking",
  title: "The Work of Looking",
  subtitle:
    "Ten weeks inside the Altadena Historical Society — what archival research actually felt like.",
  threadLabel: "Subthread H",
  category: "Method",
  summary:
    "Before any story could be written, the archive had to be entered, requested, handled, sorted, and — often — failed at. These are field photographs from the process itself.",
  openingImage: "/images/archive-process/img_6729.webp",
  openingImageCaption:
    "Altadena Chamber of Commerce pamphlets and directories, on a reading-room shelf at the Altadena Historical Society.",
  openingImageDate: "2026",
  openingImageInstitution: "Project field photograph",
  portalImage: "/images/archive-process/img_6751.webp",
  sections: [
    {
      type: "text",
      content:
        "This project did not begin with a thesis. It began with ten weeks of looking — at boxes, at labels, at the spaces between folders. The archive was not a database. It was a room, a shelf, a clock on the wall, and a person at a desk who knew where things were kept.",
    },
    {
      type: "text",
      content:
        "We took these photographs as we went, not as documentation of the archive's holdings but as documentation of our own process — the gestures and small failures of archival research itself.",
    },

    { type: "heading", content: "Arrival" },
    {
      type: "text",
      content:
        "The Altadena Historical Society sits in a small building on West Mariposa Street. The reading room is not large. Pamphlets and city directories are stacked on the open shelves; the closed collections are behind, in boxes labelled by collection number.",
    },
    {
      type: "image",
      imagePath: "/images/archive-process/img_6729.webp",
      imageCaption:
        "Reading-room shelf, Altadena Chamber of Commerce directories and pamphlets.",
      imageDate: "2026",
      imageInstitution: "Project field photograph",
    },

    { type: "heading", content: "Requesting" },
    {
      type: "text",
      content:
        "You do not browse. You ask. Each request returns a grey archival box with a handwritten label — collection name, box number, a list of what is inside. The box is heavier than it looks.",
    },
    {
      type: "image",
      imagePath: "/images/archive-process/img_6744.webp",
      imageCaption:
        "Receiving a requested box — Altadena Historical Society, Miscellaneous Newspapers.",
      imageDate: "2026",
      imageInstitution: "Project field photograph",
    },

    { type: "heading", content: "Handling" },
    {
      type: "text",
      content:
        "Newspaper from 1971 is fragile in a particular way: dry, slightly powdery, willing to tear along a fold you didn't see. You learn to turn pages from the corner. You learn that some pages have already been turned from the wrong corner, and the tear is now part of the record.",
    },
    {
      type: "image",
      imagePath: "/images/archive-process/img_6756.webp",
      imageCaption:
        "Handling a 1971 Pasadena newspaper page on school-board decisions.",
      imageDate: "2026",
      imageInstitution: "Project field photograph",
    },
    {
      type: "image",
      imagePath: "/images/archive-process/img_6774.webp",
      imageCaption:
        "An Altadena Historical Society newsletter, opened to a President's Letter by Eric Mulfinger.",
      imageDate: "2026",
      imageInstitution: "Project field photograph",
    },

    { type: "heading", content: "Sorting" },
    {
      type: "text",
      content:
        "Behind the boxes are drawers — metal, labelled in brass holders. \"Old Database.\" \"Biog. Mat. from…\" The labels are themselves a history of how this archive has been organised, and re-organised, and inherited by successive volunteers.",
    },
    {
      type: "image",
      imagePath: "/images/archive-process/img_6858.webp",
      imageCaption:
        "Cabinet drawers and large-format photo boxes, labelled by subject and decade.",
      imageDate: "2026",
      imageInstitution: "Project field photograph",
    },

    { type: "heading", content: "Failure" },
    {
      type: "text",
      content:
        "Most requests do not return what you hoped for. A box of \"E. Petersen Photo Albums\" turns out to be mostly later donations; the collection numbers on the label have been crossed out and rewritten as the holdings shifted. Many afternoons end without a single photograph that names the people you came looking for.",
    },
    {
      type: "image",
      imagePath: "/images/archive-process/img_6873.webp",
      imageCaption:
        "An archive box label — collection numbers added, partially obscured, and revised.",
      imageDate: "2026",
      imageInstitution: "Project field photograph",
    },
    {
      type: "pull-quote",
      quote:
        "The archive's silences are not blank spaces. They are the shape of what someone, at some point, did not consider worth keeping.",
      attribution: "Project research note",
    },

    { type: "heading", content: "Partial Traces" },
    {
      type: "text",
      content:
        "When something does surface — a portrait in a folder, a name on the back of a print, a caption written in pencil — it surfaces as a partial trace. Not the whole life. Not the labor. A face. A surname. A date. We photograph what we cannot take with us.",
    },
    {
      type: "image",
      imagePath: "/images/archive-process/img_6871.webp",
      imageCaption:
        "A black-and-white portrait surfacing from a hanging file of biographical folders.",
      imageDate: "2026",
      imageInstitution: "Project field photograph",
    },
    {
      type: "image",
      imagePath: "/images/archive-process/img_6782.webp",
      imageCaption:
        "Photographing a binder page — \"Altadena: 'Our City' Incorporate\" — for later study.",
      imageDate: "2026",
      imageInstitution: "Project field photograph",
    },

    { type: "heading", content: "Return Later" },
    {
      type: "text",
      content:
        "The notebook is the most important object in the room. You write what you saw, what you missed, what to ask for next time, and which folder seemed to gesture at something you couldn't yet name. The archive is not finished in one visit, or in ten weeks. The notebook is how you promise to come back.",
    },
    {
      type: "image",
      imagePath: "/images/archive-process/img_6745.webp",
      imageCaption:
        "Research notes — recording what was found, what was missed, and what to return to.",
      imageDate: "2026",
      imageInstitution: "Project field photograph",
    },
    {
      type: "text",
      content:
        "These photographs are not illustrations of the archive's holdings. They are evidence of the process of looking — the gestures, the labels, the failures, the partial finds. They belong here because the story we have written could not exist without them, and because the silences they record are themselves part of the record.",
    },

    { type: "heading", content: "How to Visit an Archive" },
    {
      type: "text",
      content:
        "If this work has nagged at you the way Christmas Tree Lane nagged at us, you can begin the same way we did. Archival research is open to anyone willing to slow down. The notes below are practical — what we wished we had known on the first day.",
    },

    { type: "heading", content: "Find and research an archive" },
    {
      type: "text",
      content:
        "Start with a question — a street, a name, a building, a missing person — and look for the institution most likely to hold material about it. Local historical societies, university special collections, public libraries, municipal records offices, and community archives all keep different kinds of records. Check the archive's website or call ahead. Some require appointments, registration, identification, or advance requests for specific materials.",
    },

    { type: "heading", content: "Read the finding aid" },
    {
      type: "text",
      content:
        "Finding aids describe collections and help you identify what boxes, folders, or items you want to request. Archival organization usually moves from broad to specific: collection, series, folder, item. Read the introduction to the finding aid first — it often explains who made the collection, why it exists, and what was excluded.",
    },

    { type: "heading", content: "Prepare for the reading room" },
    {
      type: "text",
      content:
        "Rules vary, but many archives do not allow food, drinks, pens, bags, or bulky jackets. Bring a laptop or phone, paper, and pencils. Reading rooms are often quiet and cold. Plan to stay longer than you think — locating the right folder can take most of an afternoon.",
    },

    { type: "heading", content: "Handle materials carefully" },
    {
      type: "text",
      content:
        "Wash and dry your hands. Keep documents flat. Turn pages gently. Ask archivists for book cradles, weights, or supports when working with fragile or bound materials. The order in which you return things matters; the folder's internal arrangement is itself part of the record.",
    },

    { type: "heading", content: "Ask for help" },
    {
      type: "text",
      content:
        "Archivists know the collection better than anyone. If you are unsure where to look, or what a label means, or whether something else might exist, ask. Many of the most useful materials we encountered came from a conversation, not a catalog.",
    },

    { type: "heading", content: "Ask what is missing" },
    {
      type: "text",
      content:
        "Expect the process to take time. You may encounter too much material, too little material, or the wrong material. Notice the silences as carefully as the holdings — whose names do not appear, whose work is unpictured, whose presence has been recorded only obliquely. The shape of the absence is part of what the archive tells you.",
    },

    {
      type: "text",
      content:
        "Your question is as valid as ours was. Start somewhere small, and follow what nags at you.",
    },
  ],
};

export const subthreads: Subthread[] = [
  workOfLooking,
  // ── 1. The Mountains ──────────────────────────────────────────────────────
  {
    id: "the-mountains",
    slug: "the-mountains",
    title: "The Mountains",
    subtitle: "Water, fire, and the landscape that made Altadena possible.",
    threadLabel: "Subthread A",
    category: "Landscape",
    summary:
      "The San Gabriel Mountains shaped every aspect of the foothill economy — its water, its fire, its agricultural possibility, and the conditions that required labor.",
    openingImage: "/images/the-mountains-mt-wilson-clouds.jpg",
    openingImageCaption: "Clouds — \"The Silver Lining\" — Mt. Wilson",
    openingImageAuthor: "Kindis",
    openingImageDate: "c. 1898",
    openingImageInstitution: "USC Libraries",
    portalImage: "/images/the-mountains-mt-wilson-clouds.jpg",
    sections: [
      {
        type: "text",
        content:
          "The mountains are visible from Christmas Tree Lane — the San Gabriel range, rising steeply from the foothill terrace where Altadena sits. They are the reason Altadena exists where it does. They determine the climate, the water supply, the fire risk, and the character of the soil.",
      },
      {
        type: "text",
        content:
          "Benjamin Eaton, whose name now marks the January 2025 fire, developed the water infrastructure from Eaton Canyon in the 1870s. A gorge that cuts through the San Gabriel front range, Eaton Canyon carried the snowmelt and rainfall that made the foothill agricultural economy possible. Without that water, the ranches of the 1880s would not have existed. Without the ranches, there would have been no Woodbury development. Without the Woodbury development, there would be no Christmas Tree Lane.",
      },
      {
        type: "pull-quote",
        quote:
          "The mountains gave the water. The water enabled the ranches. The ranches required the labor. The labor planted the trees.",
        attribution: "Project research note",
      },
      {
        type: "text",
        content:
          "The Tongva people — the indigenous inhabitants of the Los Angeles basin and its surrounding mountains — had a relationship to the San Gabriel range that preceded the settler economy by thousands of years. The mountains were named and known. Springs and canyons were used, tended, and understood through knowledge systems that were not written in the colonial sense and have largely not been preserved in colonial archives.",
      },
      {
        type: "archive-note",
        archiveStatus: "ghost",
        archiveNote:
          "No systematic record of Tongva relationships to specific springs, canyons, or plant communities in the Eaton Canyon watershed has been located in any archive we consulted. The knowledge existed. The archive chose not to record it.",
      },
      {
        type: "text",
        content:
          "The Eaton Fire of January 2025 was driven by Santa Ana winds — the same Diablo wind pattern that has been shaping fire behavior in these mountains for millennia. The fire ecology that made the fire possible is the same ecology that gave the mountains their character. The mountains did not change. The relationship to them changed.",
      },
      {
        type: "pull-quote",
        quote:
          "The same mountain range that supported a Tongva economy for thousands of years became, under settler colonialism, the source of water for a foothill agricultural economy that required imported labor to function.",
        attribution: "Project research note",
      },
    ],
  },

  // ── 2. Imagined Altadenas ─────────────────────────────────────────────────
  {
    id: "imagined-altadenas",
    slug: "imagined-altadenas",
    title: "Imagined Altadenas",
    subtitle:
      "From Woodbury's imported landscape fantasy to Zane Grey's Western myth, Octavia Butler's speculative futures, and Martine Syms's later invocations of Altadena, this thread follows how the place has been repeatedly written, projected, and reimagined.",
    threadLabel: "Subthread B",
    category: "Imagination",
    summary:
      "Altadena has repeatedly been imagined from elsewhere: through real estate fantasy, Western myth, speculative fiction, disaster futures, and Black futurity.",
    openingImage: "/images/imagined-altadenas/zane-grey-house-altadena.jpg",
    openingImageCaption:
      "Home of Zane Grey at 280 East Mariposa Street, Altadena, California",
    openingImageInstitution: "USC Libraries",
    portalImage: "/images/imagined-altadenas/zane-grey-house-altadena.jpg",
    sections: [
      {
        type: "text",
        content:
          "Woodbury's deodar-lined driveway was one kind of imagined Altadena: a landscape imported through travel, botanical networks, and real estate speculation. But it was not the last. Across the twentieth and twenty-first centuries, Altadena continued to become a place through which writers projected myths, futures, and claims about the West.",
      },
      {
        type: "heading",
        content: "Zane Grey and the Western Imaginary",
      },
      {
        type: "text",
        content:
          "In 1907, novelist Zane Grey moved to a Mediterranean Revival-style house at 280 East Mariposa Street, a few streets away from Christmas Tree Lane. Grey is known for popularizing the Western genre through novels that mythologized the American frontier: unsettled land, moral conflict, individualistic cowboys, and stereotyped Indigenous peoples.\n\nGrey was born in Ohio, later lived in Pennsylvania, and eventually moved to California. He is often quoted as having written, \"In Altadena, I have found those qualities that make life worth living.\" Searching for the source of this line led us to Thomas H. Pauly's 2005 biography, Zane Grey: His Life, His Adventures, His Women, which draws on unpublished journals, letters, and family-held materials.",
      },
      {
        type: "image",
        imagePath: "/images/imagined-altadenas/zane-grey-portrait-1925.jpg",
        imageCaption: "Zane Grey, author of Western novels",
        imageDate: "1925",
        imageInstitution: "Wikimedia Commons",
      },
      {
        type: "text",
        content:
          "Grey's writing turned to the recent past to construct a mythic West. In this sense, his Altadena was not simply a place where he lived. It was a setting through which the West could be imagined, romanticized, and made into narrative.",
      },
      {
        type: "image",
        imagePath: "/images/imagined-altadenas/zane-grey-lees-ferry-1907.jpg",
        imageCaption:
          "\"A dangerous crossing\" — frontispiece illustration, The Last of the Plainsmen, Zane Grey",
        imageDate: "1908, 2nd ed. 1911",
        imageInstitution: "The Huntington Library",
      },
      {
        type: "image",
        imagePath: "/images/imagined-altadenas/zane-grey-house-altadena.jpg",
        imageCaption:
          "Home of Zane Grey at 280 East Mariposa Street, Altadena, California",
        imageInstitution: "USC Libraries",
      },
      {
        type: "image",
        imagePath:
          "/images/imagined-altadenas/zane-grey-estate-eaton-fire-2025.jpg",
        imageCaption: "The Zane Grey estate after the Eaton Fire, January 2025",
        imageInstitution: "Wikimedia Commons",
      },
      {
        type: "heading",
        content: "Octavia Butler and Speculative Altadena",
      },
      {
        type: "text",
        content:
          "Altadena was also home to Octavia Butler, whose imaginaries moved in a very different direction. Butler's science fiction explored race, gender, power, survival, and Black futurity. In 1995, she became the first science fiction writer to receive a MacArthur Fellowship.\n\nButler bought a home in Altadena for herself and her mother, who had supported her through years of writing and work. Her 1993 novel Parable of the Sower is set in a dystopian 2020s California shaped by climate instability, economic collapse, and social fragmentation. The novel begins in Robledo, a fictional version of Altadena, and follows its characters north through a California landscape of highways, fire, fear, and community-building.",
      },
      {
        type: "book-covers",
        bookCovers: [
          {
            src: "/images/imagined-altadenas/butler-kindred.jpg",
            title: "Kindred (1979)",
          },
          {
            src: "/images/imagined-altadenas/butler-mind-of-my-mind.jpg",
            title: "Mind of My Mind (1977)",
          },
          {
            src: "/images/imagined-altadenas/butler-parable-of-the-sower.jpg",
            title: "Parable of the Sower (1993)",
          },
        ],
      },
      {
        type: "text",
        content:
          "In a way, Parable of the Sower was one beginning of this project. Before the academic quarter began, our cohort read the novel as a way to think about care, space, disaster, information, and survival.\n\nButler left her papers to The Huntington, an expansive library, museum, garden, and archive near Altadena. These include unpublished manuscripts, notecards, pictures, essays, and more materials. Spending time with them reveals another kind of archive: not only what a place was, but what futures could be imagined from it.",
        inlineExternalLink: {
          word: "materials",
          href: "https://www.huntington.org/collections/lib-mssoeb",
          ariaLabel: "Open Huntington Library Octavia E. Butler papers",
        },
      },
      {
        type: "archive-note",
        archiveStatus: "confirmed",
        archiveNote:
          "Octavia E. Butler papers, The Huntington Library, San Marino. Collection includes manuscripts, notecards, photographs, and unpublished drafts.",
      },
      {
        type: "heading",
        content: "Martine Syms and Later Futures",
      },
      {
        type: "text",
        content:
          "Butler's influence can be traced in later works on disaster, community, and the environment, including Solitude by Martine Syms, who is also from Altadena. Syms's 2015 work ends with the protagonist, Junie, reading aloud to a group of community members, beginning with a nod to Altadena's \"qualities that make life worth living.\"",
      },
      {
        type: "image",
        imagePath:
          "/images/imagined-altadenas/martine-syms-zane-grey-quote.png",
        imageCaption: "Passage from Martine Syms, Solitude, 2015",
      },
      {
        type: "text",
        content:
          "If Grey's Altadena helped produce a mythic West, and Butler's Altadena helped generate speculative futures, Syms's work returns to the gaps between memory, place, and representation. Together, these figures show Altadena as a landscape repeatedly imagined through literature, race, futurity, and disaster.",
      },
      {
        type: "pull-quote",
        quote:
          "Take a moment to read or visit Solitude. What threads here return to Butler's work? What futures does Syms imagine from Altadena?",
        attribution: "Reader prompt",
      },
      {
        type: "text",
        content:
          "This subthread does not leave the deodars behind. It returns to them differently. Woodbury's dream of an Italianate driveway was one imagined Altadena. Zane Grey, Octavia Butler, and Martine Syms reveal others. The question is not only what Altadena was, but who was allowed to imagine it, who was erased by those imaginaries, and what futures remain possible.",
      },
    ],
  },

  // ── 3. Land and Its Claims ────────────────────────────────────────────────
  {
    id: "land-and-claims",
    slug: "land-and-claims",
    title: "Land and Its Claims",
    subtitle: "From Tongva territory to Spanish rancho to survey line to redlining.",
    threadLabel: "Subthread C",
    category: "Power & Property",
    summary:
      "From Tongva land and Spanish rancho to American survey lines, subdivision, Lake Avenue, and redlining, this thread follows how land became property and property became racial geography.",
    openingImage: "/images/christmas-tree-lane/ctl-daytime-mountains.jpg",
    openingImageCaption: "Santa Rosa Avenue looking north",
    openingImageInstitution: "Security Pacific National Bank Collection — Los Angeles Public Library",
    portalImage: "/images/christmas-tree-lane/ctl-daytime-mountains.jpg",
    sections: [
      {
        type: "text",
        content:
          "The seeds John Woodbury ordered from the USDA traveled through a federal network designed to facilitate something very specific: the transfer of land from Indigenous and Mexican claimants to American settlers. The Homestead Acts, the land surveys, the USDA's own seed programs — these were instruments of settler colonialism, the project not merely of conquering a territory but of transforming it into private property, farm by farm, tract by tract.",
      },
      {
        type: "text",
        content:
          "The mechanism in Altadena's case was a survey line drawn immediately after California was admitted to the United States as a spoil of the Mexican-American War in 1848. Under the Land Ordinance of 1785, land had to be surveyed and recorded before it could be opened for sale or settlement. The survey divided the old Rancho San Pasqual — itself a Spanish land grant imposed over Tongva territory — into a grid of square-mile sections.\n\nLake Avenue, which would become one of the most racially significant streets in Altadena's twentieth century, began its life as a pencil line on a surveyor's map.",
      },
      {
        type: "archive-note",
        archiveStatus: "partial",
        archiveNote:
          "Tongva oral traditions and archaeological evidence document prior claims. Written documentation of those claims is colonial in origin and treats the prior claimants as objects of, rather than participants in, their own history.",
      },
      {
        type: "pull-quote",
        quote:
          "The land was sold, subdivided, and developed. The archive of the subdivision is thorough. The archive of what preceded it is almost entirely absent.",
        attribution: "Project research note",
      },
      { type: "heading", content: "The Grid Stayed" },
      {
        type: "text",
        content:
          "The mansion was never built, but the street grid stayed. The trees stayed. Around them, over the next several decades, Altadena was slowly subdivided into something that resembled the Woodburys' vision without ever quite becoming it.",
      },
      {
        type: "text",
        content:
          "The real estate boom that launched Altadena in 1887 collapsed almost immediately. The Southern California land bubble burst in 1888, and Altadena entered a long period of modest agricultural growth: ranches, orchards, and the gradual accretion of middle-class homes.",
      },
      {
        type: "text",
        content:
          "The grid of streets the Woodburys had platted organized this growth. Lake Avenue, that original survey line, ran north\u2013south through the middle of it all. The community that grew up around that line was, on the surface, undivided. Beneath the surface, it was already being divided in ways that would not fully reveal themselves for another half century.",
      },

      { type: "heading", content: "Mapping Inequality" },
      {
        type: "text",
        content:
          "In the 1930s, the federal Home Owners' Loan Corporation produced color-coded maps of cities across the United States. Wealthy white neighborhoods were shaded green: safe for investment, eligible for federally backed mortgages. Areas with racial covenants were marked as more restricted. Areas described as occupied by Black residents and other racialized groups were shaded red: places where federally backed mortgage lending would be withheld.",
      },
      {
        type: "text",
        content:
          "The practice gave its name to a geography of exclusion that structured American cities for generations: redlining.",
      },
      {
        type: "text",
        content:
          "Altadena's map was not uniformly red. Portions of the community, particularly West Altadena, where land was less expensive and the geography less desirable to earlier speculative development, became accessible to Black buyers in ways that neighboring Pasadena, with its more stringent covenant enforcement, often was not. This was not generosity. It was the residue of the Woodburys' failed dream: the land nobody had finished wanting.",
      },
      {
        type: "text",
        content:
          "The line that had begun as a surveyor's pencil stroke in the 1840s \u2014 Lake Avenue \u2014 became, in the twentieth century, a de facto racial boundary. West of Lake became one of the places where Black families came when elsewhere was closed.",
      },
      {
        type: "text",
        content:
          "The University of Richmond's Mapping Inequality project has digitized the original HOLC maps and area descriptions for Los Angeles, including Altadena \u2014 a way to see the strokes of color, and the language that accompanied them, in their own hand.",
        inlineExternalLink: {
          word: "Mapping Inequality",
          href: "https://dsl.richmond.edu/panorama/redlining/map/CA/LosAngeles/area_descriptions#loc=12/34.0956/-118.0692",
          ariaLabel:
            "Open the Mapping Inequality project for Los Angeles at the University of Richmond Digital Scholarship Lab",
        },
      },
      {
        type: "text",
        content:
          "Reader prompt \u2014 take a moment to look at the Mapping Inequality project. Find a place meaningful to you \u2014 a home, a family home, a gathering place, a grocery store \u2014 and see how your life engages with the strokes of the past.",
      },
      {
        type: "text",
        content:
          "The same geography that shaped the planting of the deodars in 1885 continued to shape who could live in Altadena a century later.",
      },
      {
        type: "text",
        content:
          "Today, on land still shaped by these older claims, neighbors exchange seeds through the Altadena Seed Library \u2014 a small contemporary practice of returning plants to common circulation.",
        inlineExternalLink: {
          word: "Altadena Seed Library",
          href: "https://www.altadenaseedlibrary.com/",
          ariaLabel: "Open the Altadena Seed Library website",
        },
      },
    ],
  },

  // ── 4. Plants That Were There First ──────────────────────────────────────
  {
    id: "plants-that-were-there-first",
    slug: "plants-that-were-there-first",
    title: "Plants That Were There First",
    subtitle: "Native ecology, Tongva plant knowledge, and what was displaced.",
    threadLabel: "Subthread D",
    category: "Landscape",
    summary:
      "The deodar was one introduced species in a landscape being transformed from its indigenous ecology. Some of what was displaced is still recoverable.",
    openingImage: "/images/deodar-himalaya/herbarium-janaki-1999.jpg",
    openingImageCaption: "Cedrus deodara herbarium specimen",
    openingImageAuthor: "Janaki Ammal",
    openingImageDate: "1999",
    openingImageInstitution: "Botanical Research Laboratory, Jammu & Kashmir",
    portalImage: "/images/deodar-himalaya/herbarium-janaki-1999.jpg",
    sections: [
      {
        type: "text",
        content:
          "The deodar cedars on Santa Rosa Avenue are not native to California. They are native to the western Himalaya, introduced through British colonial botanical networks and planted in Altadena by a California developer in 1885. The deodar is an introduced species — but so are most of the plants that now make up Altadena's landscape.",
      },
      {
        type: "text",
        content:
          "Before the deodars, before the agricultural ranches, before the water infrastructure of the 1870s, the San Gabriel foothills supported a plant community that bore no resemblance to what is there now. Coastal sage scrub on south-facing slopes. Chaparral on the steeper terrain. Oak woodland along the canyon bottoms and seasonal streams. Native bunchgrasses in the valley floor.",
      },
      {
        type: "archive-note",
        archiveStatus: "partial",
        archiveNote:
          "Botanical survey records from the 1880s and 1890s document the changing vegetation of the San Gabriel foothills as agriculture expanded. These records are thorough about what was being planted and largely silent about what was being displaced.",
      },
      {
        type: "text",
        content:
          "The Tongva people had plant knowledge accumulated over thousands of years in this landscape. Specific plants — white sage, black sage, toyon, lemonade berry, California buckwheat — were used for food, medicine, fiber, and ceremony. This knowledge was embedded in specific places: this spring, this slope, this canyon bottom. It was not abstract. It was locational.",
      },
      {
        type: "pull-quote",
        quote:
          "The botanical introduction of the deodar was one gesture in a much larger project of transformation — a landscape reshaped from its indigenous ecology into an economy.",
        attribution: "Project research note",
      },
      {
        type: "text",
        content:
          "Some native plants persisted through the transformation. California oaks — Quercus agrifolia in particular — survived in some canyon locations. Native bunchgrasses and sage scrub persisted on less-cultivated slopes. After the Eaton Fire of 2025, some native species that had been suppressed for decades were among the first to resprout from root systems that had survived underground.\n\nThere is a restoration ecology movement in the San Gabriel foothills working to recover some of what was lost. This is slow, partial, and contested work. What 'native' means after 150 years of introduced species is not a simple question.",
      },
    ],
  },

  // ── 5. The Black Community and the Archive's Silence ─────────────────────
  {
    id: "black-community-archive-silence",
    slug: "black-community-archive-silence",
    title: "The Black Community and the Archive's Silence",
    subtitle:
      "The archival silence around Chinese labor in 1885 opens onto a broader problem: what official and digital archives have failed to preserve about Altadena's Black community.",
    threadLabel: "Subthread \u2014",
    category: "Memory & Silence",
    summary:
      "The same logic that made the Chinese workers nearly invisible in 1885 also shaped later archival silences around Altadena's Black community: zoning and redlining maps were easy to find; daily life was not.",
    portalSummary:
      "The same logic that made the Chinese workers nearly invisible in 1885 also shaped later archival silences around Altadena's Black community. In the digital archives we searched, zoning maps and redlining maps were easy to find. Daily life, family photographs, church networks, mutual aid, and ordinary Black domestic life were much harder to locate.",
    openingImage:
      "/images/black-community-archive-silence/holc-redlining-altadena-1939.png",
    openingImageCaption:
      "Residential Security Map of Altadena \u2014 Home Owners' Loan Corporation, September 30, 1939. The neighborhoods graded \u201cC\u201d and \u201cD\u201d were systematically denied federally insured mortgages.",
    openingImageDate: "1939",
    openingImageInstitution:
      "Mapping Inequality \u2014 Home Owners' Loan Corporation",
    portalImage:
      "/images/black-community-archive-silence/holc-redlining-altadena-1939.png",
    sections: [
      { type: "heading", content: "What the Archive Made Easy to Find" },
      {
        type: "text",
        content:
          "Searching the digital collections for Altadena's Black community in 2025 produced a strange asymmetry. Zoning maps were easy to find. Redlining maps were easy to find. The instruments of restriction had been preserved with bureaucratic care. The lives those instruments shaped \u2014 family photographs, church networks, mutual aid, ordinary domestic life \u2014 were much harder to locate.",
      },
      {
        type: "image",
        imagePath:
          "/images/black-community-archive-silence/holc-redlining-altadena-1939.png",
        imageCaption:
          "Residential Security Map of Altadena and vicinity. Neighborhoods graded \u201cC\u201d (yellow) and \u201cD\u201d (red) were systematically denied federally insured mortgages.",
        imageDate: "September 30, 1939",
        imageInstitution:
          "Home Owners' Loan Corporation \u2014 Mapping Inequality",
      },
      {
        type: "image",
        imagePath:
          "/images/black-community-archive-silence/altadena-zoning-map-regional-planning.png",
        imageCaption:
          "Zoning Map of the Altadena District in Los Angeles County, prepared by the Regional Planning Commission.",
        imageInstitution:
          "Los Angeles County Regional Planning Commission",
      },
      {
        type: "pull-quote",
        quote:
          "The instruments of restriction had been preserved with bureaucratic care. The lives those instruments shaped were much harder to locate.",
        attribution: "Project research note",
      },

      { type: "heading", content: "West Altadena" },
      {
        type: "text",
        content:
          "By the mid-twentieth century, Altadena had become home to a significant Black community. Families moved into the unincorporated area north of Pasadena, where the restrictive covenants that governed neighboring cities were sometimes less rigorously enforced. The community that took shape \u2014 schools, churches, businesses, mutual aid networks \u2014 became known as West Altadena.",
      },
      {
        type: "image",
        imagePath:
          "/images/black-community-archive-silence/black-population-altadena-1940.png",
        imageCaption:
          "Black population in Altadena, 1940. Lake Avenue marks the long-standing east/west dividing line; the densest Black settlement was concentrated west of Lake.",
        imageDate: "1940 census visualization",
      },
      {
        type: "text",
        content:
          "After the federal Fair Housing Act of 1968, Black families moved into Altadena in larger numbers, buying homes in neighborhoods that had previously been closed to them. By the late twentieth century, Altadena was one of the most economically and culturally significant Black homeowner communities in Southern California.",
      },

      { type: "heading", content: "What the Search Did Not Return" },
      {
        type: "text",
        content:
          "The Eldridge Cleaver family lived in Altadena. There are photographs of his Altadena childhood that document a Black family's domestic life in the foothills in the 1940s and 1950s. A kindergarten class photograph from 1960 records a generation of Black children attending an Altadena public school. A 1978 photograph of the Radiant Royalty pageant records civic life organized by and for Altadena's Black community. None of these images surfaced easily in the digital archives we searched. They exist in family albums, in private collections, and in institutions that have not yet been digitized.",
      },
      {
        type: "image",
        imagePath:
          "/images/black-community-archive-silence/altadena-community-gathering.png",
        imageCaption:
          "Community gathering in Altadena, photographer and date unrecorded. Images of ordinary Black social life in Altadena are common in family collections and rare in institutional archives.",
      },
      {
        type: "archive-note",
        archiveStatus: "ghost",
        archiveNote:
          "Calisphere search: \u201cblack community Altadena\u201d \u2014 results minimal. The absence of digital documentation does not mean the absence of history. It means the absence of digitization, of collection, of institutional priority.",
        inlineExternalLink: {
          word: "Calisphere search",
          href: "https://calisphere.org/search/?q=black%20community%20Altadena",
          ariaLabel: "Calisphere search for 'black community Altadena'",
        },
      },

      { type: "heading", content: "Ghost Markers" },
      {
        type: "text",
        content:
          "What the digital archive could not show, the neighborhood itself still carries. The infrastructure of West Altadena's Black community is visible in the form of ghost markers \u2014 churches still standing, social halls converted to other uses, the locations of barbershops and beauty salons remembered by the people who used them. Octavia's Bookshelf, opened in 2023 and named for Altadena-raised writer Octavia E. Butler, is a recent addition to a long lineage of Black-owned cultural space. The Little Red Hen Coffee Shop, a fixture of West Altadena civic life, served as a gathering place across decades.",
      },

      { type: "heading", content: "After the Fire" },
      {
        type: "text",
        content:
          "The Eaton Fire of January 2025 destroyed hundreds of homes in West Altadena and burned through the material history of this community: family photographs, letters, deeds, certificates, church records, and the unindexed memory of ordinary life. In its aftermath, the Altadena Historical Society has begun an active effort to document the stories of the Black families affected, soliciting photographs and oral histories that the previous century of archival practice did not seek out.",
        inlineExternalLink: {
          word: "Altadena Historical Society",
          href: "https://www.altadenahistoricalsociety.org/",
          ariaLabel: "Altadena Historical Society website",
        },
      },

      { type: "heading", content: "Documentation Is Still Possible" },
      {
        type: "text",
        content:
          "An archival silence is not an empty space. It is the cumulative result of a hundred years of decisions about what was worth keeping, who counted as a subject, and which lives the institutions were built to hold. Those decisions can be revised. If you hold photographs, letters, or memories of the Black community of Altadena, they belong to this history. The archive is still being made.",
      },
      {
        type: "pull-quote",
        quote:
          "The emptiness of a search result is itself a form of evidence \u2014 evidence of what the archive was built to preserve, and what it was not.",
        attribution: "Project research note",
      },
    ],
  },

  // ── 6. Fire, Water, and the Foothill Landscape ────────────────────────────
  {
    id: "fire-water-foothills",
    slug: "fire-water-foothills",
    title: "Fire, Water, and the Foothill Landscape",
    subtitle: "The same ecology that made the fire possible also shaped the survival of the deodars.",
    threadLabel: "Subthread F",
    category: "Landscape",
    summary:
      "The same foothill ecology that made the fire possible also shaped the survival of the deodars — and the conditions that required labor in the first place.",
    openingImage: "/images/christmas-tree-lane/ctl-usc-1931.webp",
    openingImageCaption: "Christmas Tree Lane, 1931",
    openingImageDate: "1931",
    openingImageInstitution: "USC Libraries",
    portalImage: "/images/christmas-tree-lane/ctl-usc-1931.webp",
    sections: [
      {
        type: "text",
        content:
          "Cedrus deodara evolved in landscapes with periodic fire. In the Himalayan foothills where it originated, surface fires were a regular feature of the ecosystem. The deodar's thick bark and deep root systems are adapted to survive them — to outlast the fire and continue growing.",
      },
      {
        type: "text",
        content:
          "The same fire ecology that makes the California chaparral burn may have made the deodars resistant — an adaptation carried from the Himalayan foothills to the San Gabriel foothills without anyone planning it. The tree was selected from a landscape of fire and planted into another landscape of fire, and it survived both.",
      },
      {
        type: "pull-quote",
        quote:
          "The trees were there when we arrived. They will likely be there when we leave. The landscape has its own temporality, indifferent to ours.",
        attribution: "Field note, January 2025",
      },
      {
        type: "text",
        content:
          "After the Eaton Fire, the deodar canopy remained largely intact while structures around it burned. This uncertainty is itself significant. The trees' survival was not planned, not expected, and not fully understood. It emerged from the intersection of a particular tree's evolutionary history with a particular fire's behavior in a particular landscape.",
      },
      {
        type: "text",
        content:
          "The trees are not passive objects of history. Their survival carries information about soil, water, fire, and 140 years of the San Gabriel foothill climate. The rings inside their trunks record droughts, wet years, cold snaps — a different kind of archive than the ones we consulted. No one chose what they recorded. No one decided what to keep.",
      },
      {
        type: "pull-quote",
        quote:
          "The archive the trees hold is more complete, in some ways, than the archive the humans left. It records the weather of 140 years without deciding that some years were worth preserving and others were not.",
        attribution: "Project research note",
      },
    ],
  },

  // ── 7. Our Experience With the Archive ───────────────────────────────────
  {
    id: "archive-process",
    slug: "archive-process",
    title: "Our Experience With the Archive",
    subtitle: "Boxes, folders, finding aids, handwriting, dead ends, and partial discoveries.",
    threadLabel: "Subthread G",
    category: "Method",
    summary:
      "The project is also about the experience of searching: boxes, folders, finding aids, handwriting, dead ends, and partial discoveries.",
    openingImage: "/images/christmas-tree-lane/ctl-usc-1953.webp",
    openingImageCaption: "Christmas Tree Lane, 1953",
    openingImageDate: "1953",
    openingImageInstitution: "USC Libraries",
    portalImage: "/images/christmas-tree-lane/ctl-usc-1953.webp",
    sections: [
      {
        type: "text",
        content:
          "We came to this archive from outside the community. We are not descendants of the workers whose absence we are documenting. We are not residents of Altadena. We came with research methods and left with questions about the limits of those methods — and about what it means to research someone else's history.",
      },
      {
        type: "pull-quote",
        quote:
          "We compared notes. We noticed that what we had found independently were the same gaps. The absence was consistent. It was structural.",
        attribution: "Project meeting notes, 2024",
      },
      {
        type: "text",
        content:
          "Reading manuscript records is its own kind of archival encounter. The handwriting was difficult. Some pages were water-damaged. Some entries were illegible. There is a particular feeling that comes from looking for something and not finding it. It is different from looking for something and finding it.\n\nThe archive of absence has its own texture. You learn to read what is not there as carefully as what is.",
      },
      {
        type: "researcher",
        researcherName: "Hugo",
        content:
          "I was surprised about how a large part of the Altadena Historical Society's archive was about land and ownership. There are plenty of pictures of the ranches, their owners and families — nothing about the Chinese workers. The archival process chose not to record their presence, not out of malice, I think, but out of indifference, which is its own form of violence.",
      },
      {
        type: "text",
        content:
          "We tried to be clear about the limits of our research. We did not want to fill the gaps with speculation. We wanted to mark the gaps — to make the absence visible without pretending to resolve it. We marked documents that were partial, uncertain, uncatalogued. We noted the ghosts.\n\nThis is a methodological choice with an ethical dimension: to say 'we don't know' rather than to offer a plausible reconstruction that might feel like knowledge.",
      },
      {
        type: "pull-quote",
        quote:
          "The hardest thing was resisting the urge to give the workers names we did not have. We wanted to. We did not.",
        attribution: "Project research note",
      },
    ],
  },

  // ── In-preparation stubs (appear on Subthreads index; content forthcoming) ──
  {
    id: "what-lives-here",
    slug: "what-lives-here",
    title: "What Lives Here",
    subtitle:
      "The non-human residents — hummingbird, newt, acorn woodpecker — whose long tenure the archive only glances at.",
    threadLabel: "Subthread B",
    category: "Landscape",
    summary:
      "The mountains were not empty — the canyons, streambeds, and oak forests carried lives the archive recorded only by accident.",
    openingImage:
      "/images/what-lives-here/hummingbird-altadena-1934.jpg",
    openingImageCaption:
      "Hummingbird, Black-chinned, female Costa (?), photographed at Altadena, California.",
    openingImageAuthor: "John Larner",
    openingImageDate: "May 1934",
    openingImageInstitution: "UHI Altadena Archive",
    portalImage:
      "/images/what-lives-here/hummingbird-altadena-1934.jpg",
    sections: [
      {
        type: "text",
        content:
          "The mountains were not empty. The canyons, the streambeds, the oak forests at the foot of the slopes were full of creatures whose presence in the archive appears only when a human happened to encounter them — which means the record is almost entirely about the humans, and only incidentally about what they found.",
      },

      { type: "heading", content: "A hummingbird, 1934" },
      {
        type: "text",
        content:
          "In our archive there is a photograph of a hummingbird taken in Altadena in 1934. Someone went to considerable trouble. The image is improbable and very beautiful. The bird had been here long before the photograph, and will continue to be here after the archive stops.",
      },
      {
        type: "image",
        imagePath:
          "/images/what-lives-here/hummingbird-altadena-1934.jpg",
        imageCaption:
          "BIRD — HUMMING, Black-chinned: female Costa (?), Altadena, California.",
        imageAuthor: "John Larner",
        imageDate: "May 1934",
        imageInstitution: "UHI Altadena Archive",
      },

      { type: "heading", content: "A newt in the Arroyo Seco" },
      {
        type: "text",
        content:
          "There is also a photograph of a California newt (Taricha torosa) in the Arroyo Seco — a slow-moving amphibian that returns to the same streams every year to reproduce, sometimes traveling considerable distances to find them. Its presence indicates clear water, intact vegetation.",
      },
      {
        type: "text",
        content:
          "The newt has been making this journey since long before Altadena existed. It does not know about the subdivision. It has its own record of where it is from.",
      },
      {
        type: "image",
        imagePath:
          "/images/what-lives-here/california-newt-arroyo-seco.jpg",
        imageCaption:
          "California newt (Taricha torosa), Arroyo Seco.",
        imageAuthor: "Margaret Gallagher",
        imageDate: "2019",
      },

      { type: "heading", content: "An animal that archives" },
      {
        type: "text",
        content:
          "The acorn woodpecker (Melanerpes formicivorus) stores thousands of acorns in granary trees that the whole community defends and tends across generations. An animal that archives — though not for us.",
      },
      {
        type: "image",
        imagePath: "/images/what-lives-here/acorn-woodpecker.png",
        imageCaption:
          "Acorn woodpecker (Melanerpes formicivorus) at a granary tree.",
      },

      { type: "heading", content: "The plants that were there first" },
      {
        type: "text",
        content:
          "European botanists began classifying the chaparral of the San Gabriel Mountains in the 1850s. Among them was Charles Christopher Parry, whose name persists in several plants he collected in these canyons: Delphinium parryi, Parry's larkspur, still growing in the same places where he gathered specimens nearly two centuries ago. The University and Jepson Herbaria hold pressed specimens collected specifically at Altadena \u2014 fragile sheets from Rubio Canyon, Millard Canyon, and the slopes above Echo Mountain, mounted on archival paper and labeled in pencil with the canyon and the elevation where they were gathered.",
      },
      {
        type: "text",
        content:
          "The manzanita (Arctostaphylos glandulosa) stores energy in a woody root burl underground. The above-ground shrub can burn entirely and the plant will resprout. The canyon dudleya (Dudleya cymosa) grows from rock faces and cliff edges, holding water in its leaves through the long dry summers. It is found in the San Gabriel Mountains and almost nowhere else. The paintbrush (Castilleja applegatei) is semi-parasitic, drawing nutrients from the roots of neighboring plants \u2014 an organism whose life depends on relations the eye cannot see, on a community older than any deed.",
      },
      {
        type: "image",
        imagePath:
          "/images/what-lives-here/delphinium-parryi-rubio-canyon-1918.png",
        imageAuthor: "Frank W. Peirson",
        imageCaption: "Delphinium parryi, Rubio Canyon, Altadena.",
        imageDate: "1918",
        imageInstitution:
          "University and Jepson Herbaria Specimen Portal, University of California, Berkeley",
      },
      {
        type: "image",
        imagePath:
          "/images/what-lives-here/arctostaphylos-glandulosa-altadena-1918.png",
        imageAuthor: "Frank W. Peirson",
        imageCaption: "Arctostaphylos glandulosa, Altadena.",
        imageDate: "1918",
        imageInstitution:
          "University and Jepson Herbaria Specimen Portal, University of California, Berkeley",
      },
      {
        type: "image",
        imagePath:
          "/images/what-lives-here/delphinium-cardinale-rubio-canyon-1918.png",
        imageAuthor: "Frank W. Peirson",
        imageCaption: "Delphinium cardinale, Rubio Canyon, Altadena.",
        imageDate: "1918",
        imageInstitution:
          "University and Jepson Herbaria Specimen Portal, University of California, Berkeley",
      },
      {
        type: "image",
        imagePath:
          "/images/what-lives-here/dudleya-cymosa-millard-canyon-2003.png",
        imageAuthor: "Dean W. Taylor",
        imageCaption: "Dudleya cymosa, Millard Canyon, Altadena.",
        imageDate: "2003",
        imageInstitution:
          "University and Jepson Herbaria Specimen Portal, University of California, Berkeley",
      },
      {
        type: "text",
        content:
          "Parry's own field notebooks from 1849\u20131850 survive in the Charles Christopher Parry Collection at Iowa State University Library \u2014 the original handwritten record of a botanist moving through California, naming what he found.",
        inlineExternalLink: {
          word: "Charles Christopher Parry Collection",
          href: "https://digitalcollections.lib.iastate.edu/ccparry/",
          ariaLabel:
            "Open the Charles Christopher Parry Collection at Iowa State University Library",
        },
      },
      {
        type: "text",
        content:
          "For a living catalog of what still grows in these canyons today, the Eaton Canyon Nature Center Associates maintain a Plants of Eaton Canyon list \u2014 a continuation, in a quieter register, of the work Parry began.",
        inlineExternalLink: {
          word: "Plants of Eaton Canyon",
          href: "https://www.ecnca.org/plants-2/",
          ariaLabel:
            "Open the Plants of Eaton Canyon list, Eaton Canyon Nature Center Associates",
        },
      },

      {
        type: "pull-quote",
        quote:
          "They knew this place before the deodars arrived, and they know it still.",
      },
      {
        type: "text",
        content:
          "These creatures \u2014 and these plants \u2014 carry knowledge of this landscape that no document holds: the reliable streams, the productive slopes, the corridors that remain passable after fire.",
      },
    ],
  },
  {
    id: "water-and-mud",
    slug: "water-and-mud",
    title: "Water and Mud",
    subtitle:
      "Altadena is also a story of water: the streams that made subdivision possible, the irrigation that sustained the deodars, and the debris flows that follow when fire strips the mountains bare.",
    threadLabel: "Subthread —",
    category: "Landscape",
    summary:
      "Altadena's deodars depended on irrigation, but in the San Gabriel foothills, water also returns after fire as mud, debris, and force.",
    openingImage:
      "/images/water-and-mud/eaton-canyon-pasadena-stereograph.png",
    openingImageCaption: "Eaton's Canyon, Pasadena",
    openingImageInstitution:
      "Huntington Digital Library — c. 1880–1900",
    portalImage: "/images/water-and-mud/ribbon-rock-falls-rubio-canyon.png",
    sections: [
      {
        type: "heading",
        content: "Water Is Not a Backdrop",
      },
      {
        type: "text",
        content:
          "Water in the San Gabriel foothills is not a backdrop. It is a force: produced abundantly in winter, withheld almost entirely in summer, and released all at once when fire has stripped the slopes of the vegetation that would otherwise slow it down.",
      },
      {
        type: "image",
        imagePath:
          "/images/water-and-mud/eaton-canyon-pasadena-stereograph.png",
        imageCaption:
          "View of people sitting on boulders next to a creek among oak trees in Eaton Canyon.",
        imageDate: "1880–1900",
        imageInstitution: "Huntington Digital Library",
      },
      {
        type: "heading",
        content: "Channels, Irrigation, and Capital",
      },
      {
        type: "text",
        content:
          "Benjamin Eaton arrived in the 1860s and was the first to channel the streams of Eaton Canyon, Millard Canyon, and the Arroyo Seco, cutting them from their natural courses to make the alluvial fan farmable and to supply the ranches that preceded subdivision. Water made the land legible to capital. Without Eaton's infrastructure, the Woodbury brothers could not have sustained their seedlings through the first dry season. Without irrigation channels, there would be no Christmas Tree Lane.",
      },
      {
        type: "image",
        imagePath: "/images/water-and-mud/switzer-falls-bear-canyon-1911.png",
        imageAuthor: "Harry Vroman",
        imageCaption:
          "Switzer Falls in Bear Canyon, near Altadena, California.",
        imageDate: "1911–1914",
        imageInstitution:
          "Autry Museum of the American West's Collections Online",
      },
      {
        type: "image",
        imagePath: "/images/water-and-mud/ribbon-rock-falls-rubio-canyon.png",
        imageCaption: "Ribbon Rock Falls, Rubio Canyon.",
        imageDate: "n.d.",
        imageInstitution:
          "Seaver Center for Western History Research, Los Angeles County Museum of Natural History",
      },
      {
        type: "text",
        content:
          "Daniel Medina's PBS SoCal essay, The Other River That Defined L.A., traces how the San Gabriel River was channelized through the twentieth century — a parallel, larger-scale story to the smaller streams Eaton diverted in Altadena.",
        inlineExternalLink: {
          word: "The Other River That Defined L.A.",
          href: "https://www.pbssocal.org/shows/departures/the-other-river-that-defined-l-a-the-san-gabriel-river-in-the-20th-century",
          ariaLabel:
            "Open Daniel Medina's PBS SoCal essay: The Other River That Defined L.A.",
        },
      },
      {
        type: "heading",
        content: "After Fire, Water Returns as Mud",
      },
      {
        type: "text",
        content:
          "But water in these mountains is not only a resource to be channeled. It is also a consequence: of fire, of stripped slopes, of a watershed altered by a century of land use decisions. Fire and water in the San Gabriel foothills do not work separately. When fire scars the watershed and removes vegetation, the first heavy rain sends everything downhill at once.",
      },
      {
        type: "text",
        content:
          "In January 1934, following the Brown Mountain fire, a wall of debris moved through La Crescenta and Montrose — twenty feet high, indifferent to property lines. The debris basins built afterward are still above Altadena. In the photographs from the 1930s and 1940s, they appear functional and unglamorous: wide concrete mouths open to the slope, waiting for what comes down.",
      },
      {
        type: "image",
        imagePath: "/images/water-and-mud/lincoln-debris-basin-1936.png",
        imageCaption: "Lincoln debris basin, Altadena.",
        imageDate: "1936",
        imageInstitution:
          "University of California, Los Angeles Special Collections",
      },
      {
        type: "image",
        imagePath: "/images/water-and-mud/devils-gate-dam-parker.png",
        imageAuthor: "Harold A. Parker",
        imageCaption:
          "Devil's Gate Dam, La Cañada, Altadena and Pasadena.",
        imageInstitution: "Pasadena Digital History",
      },
      {
        type: "image",
        imagePath:
          "/images/water-and-mud/eaton-wash-dam-fire-survey-1954.png",
        imageCaption: "Fire survey, Eaton Wash Dam.",
        imageDate: "1954",
        imageInstitution:
          "University of Southern California Digital Library",
      },
      {
        type: "image",
        imagePath: "/images/water-and-mud/altadena-project-9625-1975.png",
        imageCaption: "Altadena Project No. 9625.",
        imageDate: "1975",
        imageInstitution: "Los Angeles County Digital Collections",
      },
      {
        type: "image",
        imagePath:
          "/images/water-and-mud/altadena-good-supply-water-1929.png",
        imageCaption:
          "\u201CAltadena has good supply of water but users are urged not to waste it, state company officers.\u201D",
        imageDate: "1929",
        imageInstitution: "Pasadena Digital History",
      },
      {
        type: "image",
        imagePath: "/images/water-and-mud/storm-damage-altadena-1958.png",
        imageCaption: "Storm damage, cave-in menace, Altadena.",
        imageDate: "1958",
        imageInstitution:
          "University of Southern California Digital Library",
      },
      {
        type: "image",
        imagePath:
          "/images/water-and-mud/water-service-not-a-given-2007.png",
        imageCaption: "\u201CWater service not a given.\u201D",
        imageDate: "2007",
        imageInstitution: "Pasadena Digital History",
      },
    ],
  },
  {
    id: "tongva-knowledge",
    slug: "tongva-knowledge",
    title: "Tongva Knowledge About This Landscape",
    subtitle:
      "Before the land was channeled, surveyed, sold, or planted with deodars, it was already known, tended, and inhabited.",
    threadLabel: "Subthread —",
    category: "Indigenous Knowledge",
    summary:
      "Before the foothills were surveyed, irrigated, or planted with deodars, they were already known through Tongva practices of land management, oral knowledge, and seasonal care.",
    openingImage:
      "/images/tongva-knowledge/harrington-gabrielino-field-notes-p33.png",
    openingImageCaption:
      "Page of field notes on the Gabrielino people.",
    openingImageAuthor: "John Peabody Harrington",
    openingImageInstitution:
      "National Museum of Natural History, Smithsonian Institution \u2014 1914\u20131922, 1933",
    portalImage:
      "/images/tongva-knowledge/harrington-gabrielino-field-notes-p33.png",
    sections: [
      { type: "heading", content: "Not a Blank Slate" },
      {
        type: "text",
        content:
          "The land Benjamin Eaton channeled in the 1860s was not a blank slate waiting for infrastructure. It had been managed for thousands of years by people who understood it in ways no irrigation canal could replicate.",
      },

      { type: "heading", content: "Landscape as Knowledge" },
      {
        type: "text",
        content:
          "The Tongva inhabited the San Gabriel foothills for thousands of years before the first Spanish expedition arrived in 1769. They did not simply live here; they managed the landscape actively, burning specific slopes in specific seasons to maintain the plant communities that provided food, fiber, and medicine. This practice kept the landscape in a state of productive diversity. The San Gabriel Mountains had an Indigenous dawn long before anyone thought to name them.",
        inlineExternalLink: {
          word: "an Indigenous dawn",
          href: "https://www.pbssocal.org/shows/departures/the-indigenous-dawn-of-the-san-gabriel-mountains",
          ariaLabel:
            "Open Daniel Medina's PBS SoCal essay: The Indigenous Dawn of the San Gabriel Mountains",
        },
      },
      {
        type: "text",
        content:
          "Anderson and Keeley's chapter Native Peoples' Relationship to the California Chaparral, in the Springer volume Valuing Chaparral, traces these burning practices and their ecological consequences in detail \u2014 a scholarly companion to what the oral record carries.",
        inlineExternalLink: {
          word:
            "Native Peoples' Relationship to the California Chaparral",
          href: "https://link.springer.com/chapter/10.1007/978-3-319-68303-4_4",
          ariaLabel:
            "Open Anderson and Keeley, Native Peoples' Relationship to the California Chaparral (Springer, 2018)",
        },
      },

      { type: "heading", content: "Repertoire, Field Notes, and Distance" },
      {
        type: "text",
        content:
          "That knowledge is oral. It was transmitted as repertoire \u2014 body to body, season to season \u2014 and it survives now in fragments of field notes taken in the early twentieth century by J. P. Harrington, a linguist who recorded what the last fluent Tongva speakers remembered. Six thousand pages, held at the Smithsonian Institution in Washington, D.C., two thousand seven hundred miles from the land they document. We have not been able to consult them. They may hold more than we know.",
        inlineExternalLink: {
          word: "Six thousand pages",
          href: "https://learninglab.si.edu/resources/view/216634",
          ariaLabel:
            "Open the John Peabody Harrington Papers: Gabrielino, Smithsonian Institution",
        },
      },
      {
        type: "image",
        imagePath:
          "/images/tongva-knowledge/harrington-gabrielino-field-notes-p33.png",
        imageAuthor: "John Peabody Harrington",
        imageCaption: "Page of field notes on the Gabrielino people.",
        imageDate: "1914\u20131922, 1933",
        imageInstitution:
          "National Museum of Natural History, Smithsonian Institution",
      },
      {
        type: "image",
        imagePath:
          "/images/tongva-knowledge/harrington-gabrielino-field-notes-p35.png",
        imageAuthor: "John Peabody Harrington",
        imageCaption:
          "Page of field notes on the Gabrielino people \u2014 on village and tribal dialects.",
        imageDate: "1914\u20131922, 1933",
        imageInstitution:
          "National Museum of Natural History, Smithsonian Institution",
      },

      { type: "heading", content: "The 1962 Map" },
      {
        type: "text",
        content:
          "A map can look authoritative while still carrying uncertainty, mediation, and distance from the landscape it claims to describe.",
      },
      {
        type: "text",
        content:
          "The Sphinx Ranch journals did not record exactly what we were looking for, but they signaled a presence. The same kind of ghost haunts the archives concerning Tongva life in the San Gabriel Valley before the first Europeans arrived.",
      },
      {
        type: "text",
        content:
          "In 1962, researchers Bernice Eastman Johnston and Allen Welts published a reconstruction of Tongva settlements at the time of the Portol\u00e1 expedition. The map was built from several layers of mediation.",
      },
      {
        type: "text",
        content:
          "It begins with the Portol\u00e1 expedition diaries of 1769 \u2014 the earliest written record of European contact with the basin and its inhabitants.",
        inlineExternalLink: {
          word: "Portol\u00e1 expedition diaries",
          href: "https://catalog.hathitrust.org/Record/000288788",
          ariaLabel:
            "Open the Diary of Gaspar de Portol\u00e1 (1769\u20131770) on HathiTrust",
        },
      },
      {
        type: "text",
        content:
          "It draws on Alfred Kroeber\u2019s 1925 anthropological handbook, itself reconstructed from interviews with surviving community members, and on Johnston and Welts\u2019 own synthesis half a century later.",
        inlineExternalLink: {
          word: "Alfred Kroeber\u2019s 1925 anthropological handbook",
          href: "https://digitalcommons.csumb.edu/hornbeck_ind_1/8/",
          ariaLabel:
            "Open Alfred L. Kroeber, Handbook of the Indians of California (1925), CSU Monterey Bay Digital Commons",
        },
      },
      {
        type: "text",
        content:
          "The map includes a note about the impossibility of exact accuracy. That note is important. It turns the map from a simple historical diagram into a layered archival object: useful, uncertain, and haunted by its own conditions of making.",
      },
      {
        type: "image",
        imagePath:
          "/images/tongva-knowledge/portola-route-detail.png",
        imageCaption:
          "Detail of a map of Gaspar de Portol\u00e1\u2019s route from San Diego to San Luis Obispo in 1769, projected on a modern map of Southern California \u2014 the route passes directly through the San Gabriel Valley.",
        imageDate: "Reproduction of an 18th-century route",
        imageInstitution: "Digital Public Library of America",
      },
      {
        type: "image",
        imagePath: "/images/tongva-knowledge/portola-portrait.png",
        imageCaption:
          "Carved portrait of Gaspar de Portol\u00e1, commander of the Spanish expedition that established Alta California in 1769.",
        imageInstitution: "Digital Public Library of America",
      },

      { type: "heading", content: "Sources for This Section" },
      {
        type: "text",
        content:
          "Bernice Eastman Johnston and Allen Welts, The Gabrielino Indians at the Time of the Portol\u00e1 Expedition (1962), Southwest Museum \u2014 the reconstructed settlement map this section discusses; reproductions are available via Wikimedia Commons.",
      },
      {
        type: "text",
        content:
          "Fray Juan Crespi, missionary explorer on the Pacific coast, 1769\u20131774 \u2014 edited by Herbert Eugene Bolton (University of California Press), the companion expedition diary to Portol\u00e1\u2019s own.",
        inlineExternalLink: {
          word:
            "Fray Juan Crespi, missionary explorer on the Pacific coast, 1769\u20131774",
          href: "https://archive.org/details/frayjuancrespimi00cres",
          ariaLabel:
            "Open Bolton\u2019s edition of Fray Juan Crespi, missionary explorer on the Pacific coast, 1769\u20131774",
        },
      },

      { type: "heading", content: "What Remains Unconsulted" },
      {
        type: "text",
        content:
          "This thread remains unfinished. The records we found are mediated through colonial expeditions, anthropological fieldwork, museums, and institutions far from the landscape they describe. A Gabrielino-Tongva basket woven before 1900 sits in the Southwest Museum of the American Indian Collection at the Autry Museum of the American West; the Harrington papers sit at the Smithsonian. What they preserve matters. What they cannot hold matters too.",
      },
    ],
  },
  {
    id: "fire",
    slug: "fire",
    title: "Fire",
    subtitle:
      "Recurring catastrophe, chaparral time, and the limits of the archive.",
    threadLabel: "Subthread \u2014",
    category: "Landscape",
    summary:
      "Fire was not background to Altadena\u2019s story. This thread follows recurring fire, archival photographs of disaster, chaparral ecology, suppression policy, and the landscape\u2019s altered cycles of return.",
    openingImage:
      "/images/fire/san-gabriel-fire-1924-mt-wilson.png",
    openingImageCaption:
      "View of the San Gabriel fire from Mount Wilson at five o\u2019clock in the morning \u2014 columns of smoke from multiple heads rising over the range after burning all night.",
    openingImageDate: "1924",
    openingImageInstitution: "University of Southern California Digital Library",
    portalImage: "/images/fire/san-gabriel-fire-1924-mt-wilson.png",
    sections: [
      { type: "heading", content: "Fire Was Not Background" },
      {
        type: "text",
        content:
          "We came to Altadena thinking about trees. The fire was in the background: a catastrophe that had already happened, the context that surrounded our project from the start. But the more we looked through the photographs in the archive, the clearer it became that fire was not background at all. It was at the core of Altadena\u2019s history: recurring, structural, and difficult to contain within a single event.",
      },
      {
        type: "image",
        imagePath: "/images/fire/fire-history-map.png",
        imageCaption:
          "A short history of fire above La Ca\u00f1ada and Altadena: Mt Lukens Fire (1933), Brown Mtn Fire (1934), La Vi\u00f1a Fire (1935) \u2014 three consecutive years of overlapping burn perimeters drawn across the front range.",
        imageInstitution: "Altadena Heritage",
      },

      { type: "heading", content: "Photographs That Keep Returning" },
      {
        type: "text",
        content:
          "In one photograph from 1935, a chimney stands where a house used to be \u2014 a sight newly familiar after January 2025. Two unknown women stand in the aftermath, their backs to the camera or their faces turned away. The archive does not record their names.",
      },
      {
        type: "image",
        imagePath: "/images/fire/chimney-survives-1935.png",
        imageCaption:
          "A stone chimney stands intact above the ruin of the house it once anchored \u2014 a small figurine still visible in its niche.",
        imageDate: "1935",
        imageInstitution:
          "Herald Examiner Collection \u2014 Los Angeles Public Library",
      },
      {
        type: "image",
        imagePath: "/images/fire/two-women-aftermath-1935.png",
        imageCaption:
          "Two unknown women in the aftermath of a forest fire, Altadena \u2014 standing among the burned beams and twisted vines of what had been a house.",
        imageDate: "October 1935",
        imageInstitution:
          "Los Angeles Daily News Negatives \u2014 UCLA Library Special Collections",
      },
      {
        type: "image",
        imagePath: "/images/fire/home-destroyed-1935.png",
        imageCaption:
          "Home destroyed by forest fire, Altadena \u2014 the foundation, a fallen radio mast, an overturned chair, the mountain behind.",
        imageDate: "October 1935",
        imageInstitution:
          "Los Angeles Daily News Negatives \u2014 UCLA Library Special Collections",
      },
      {
        type: "image",
        imagePath: "/images/fire/altadena-burned-car-1935.png",
        imageCaption:
          "Aftermath of forest fire, Altadena \u2014 a burned automobile and scorched trees on a hillside above the foothills.",
        imageDate: "October 1935",
        imageInstitution:
          "Los Angeles Daily News Negatives \u2014 UCLA Library Special Collections",
      },
      {
        type: "text",
        content:
          "In another image from the same month, men from the Pasadena Water Department are on their way to fight the fire in Eaton Canyon. The photographs from 1924, 1935, 1959, 1993, 2009, and 2025 record something that reminds us of the limit of our power. They are terrifying and fascinating, and they keep returning.",
      },
      {
        type: "image",
        imagePath: "/images/fire/pasadena-water-dept-truck-1935.png",
        imageCaption:
          "Men from the Pasadena Water Department on their way to a fire in Eaton Canyon below the Mt. Wilson Toll Road, Altadena \u2014 a crew with tools loaded onto a flatbed truck.",
        imageDate: "1935",
        imageInstitution:
          "Los Angeles Times Photographic Collection \u2014 UCLA Library Digital Collections",
      },
      {
        type: "image",
        imagePath: "/images/fire/altadena-smoldering-1935.png",
        imageCaption:
          "Smoke drifting low across a smouldering hillside in the Altadena foothills \u2014 power lines cutting through the haze, the ridge above still hidden.",
        imageDate: "c. 1935",
        imageInstitution:
          "Los Angeles Daily News Negatives \u2014 UCLA Library Special Collections",
      },
      {
        type: "image",
        imagePath: "/images/fire/mustard-seeds-1935.png",
        imageCaption:
          "Spreading mustard seeds across the burn, acting quickly to prevent possible flood damage in the Altadena brush fire region \u2014 a small line of figures across a black slope.",
        imageDate: "1935",
        imageInstitution:
          "Herald Examiner Collection \u2014 Los Angeles Public Library",
      },
      {
        type: "image",
        imagePath: "/images/fire/firemen-flames-1959.png",
        imageCaption:
          "Flames head toward firemen \u2014 silhouettes against a wall of flame at night.",
        imageDate: "1959",
        imageInstitution:
          "Valley Times Collection \u2014 Los Angeles Public Library",
      },

      { type: "heading", content: "Fire Ecology" },
      {
        type: "text",
        content:
          "The Forest Service implemented total suppression in the early twentieth century: every fire out. For decades, the chaparral accumulated fuel.",
      },
      {
        type: "image",
        imagePath: "/images/fire/schultheis-san-gabriels.png",
        imageCaption:
          "Herman Schultheis \u2014 the San Gabriel Mountains seen across the foothills, chaparral and oak woodland in the foreground.",
        imageInstitution:
          "Herman J. Schultheis Collection \u2014 Los Angeles Public Library",
      },
      {
        type: "image",
        imagePath: "/images/fire/altadena-mountain-slope.png",
        imageCaption:
          "Mountain slope on the edge of a city, Altadena \u2014 an aerial view of the front range meeting the orchards and streets below.",
        imageInstitution: "University of Southern California Digital Library",
      },
      {
        type: "image",
        imagePath: "/images/fire/altadena-scrub-foreground.png",
        imageCaption:
          "Mountain peaks showing scrub vegetation in the foreground, Altadena \u2014 the chaparral mosaic that fire shapes and is shaped by.",
        imageInstitution: "University of Southern California Digital Library",
      },
      {
        type: "text",
        content:
          "Chamise (Adenostoma fasciculatum), the most abundant shrub in Southern California chaparral, produces highly flammable resins in its leaves. It carries fire quickly through the brush, then resprouts from the root crown. The chamise does not simply endure fire. It uses it.",
      },
      {
        type: "image",
        imagePath: "/images/fire/wieslander-chamise-burn-1931.png",
        imageCaption:
          "Albert E. Wieslander \u2014 chamise type burn of 1931. A study plot photographed in the years after a fire, the bare ground and resprouting stems recorded against a metric scale.",
        imageDate: "early 1930s",
        imageInstitution:
          "Wieslander Vegetation Type Mapping Collection \u2014 UC Berkeley",
      },
      {
        type: "image",
        imagePath: "/images/fire/chaparral-regeneration-1960.png",
        imageCaption:
          "Chaparral regeneration sequence, Tunnel Rock Fire \u2014 the burned slope photographed for long-term recovery study.",
        imageDate: "1960",
        imageInstitution: "National Park Service Digital Assets",
      },
      {
        type: "text",
        content:
          "Ceanothus seeds lie dormant in the soil for decades, waiting for the heat and smoke that will open them. Manzanita stores energy underground through every dry season and every fire, patient in a way that exceeds our usual time scale.",
      },
      {
        type: "image",
        imagePath: "/images/fire/ceanothus-leucodermis.png",
        imageCaption:
          "Michael Charters \u2014 Ceanothus leucodermis in bloom. Its seeds can wait in the soil for fire-cued germination.",
        imageInstitution: "Southern California Wildflowers / USDA",
      },
      {
        type: "image",
        imagePath: "/images/fire/bigberry-manzanita.png",
        imageCaption:
          "Larry C. Oglesby \u2014 bigberry manzanita, San Gabriel Mountains. The smooth red bark of a plant adapted to drought and recurring fire.",
        imageDate: "1977",
        imageInstitution:
          "The Claremont Colleges Library Special Collections",
      },
      {
        type: "text",
        content:
          "These plants evolved with fire cycles of roughly thirty to one hundred years: time enough to mature, produce seeds, and rebuild their reserves. When fires arrive too frequently, the plants cannot complete their cycle. Chaparral converts to non-native grassland. Something that took thousands of years to develop can disappear within a generation. The archive has no photograph of that conversion. It happens too slowly and too quickly at once.",
      },

      { type: "heading", content: "Poppies After Fire" },
      {
        type: "text",
        content:
          "After the Eaton Fire, recovery appeared through seeds: dormant, scattered, waiting for disturbance.",
      },
      {
        type: "text",
        content:
          "After the 2025 fire, Ren\u00e9 Amy, who had lost his own home, sowed 250 million poppy seeds across the fire-scarred lots of Altadena. The poppies bloomed in spring 2026.",
      },
      {
        type: "text",
        content:
          "Poppy seeds can lie dormant in the soil for years, waiting for the disturbance that opens them. Fire is their condition, here again. Each thing waits for what will make it possible.",
      },
      {
        type: "text",
        content:
          "The Great Altadena Poppy Project documented the effort, and Smithsonian Magazine later reported on how Altadena residents turned to native plants after the fires.",
        inlineExternalLinks: [
          {
            word: "The Great Altadena Poppy Project",
            href: "https://pasadenajaycees.org/poppy/",
            ariaLabel:
              "Open The Great Altadena Poppy Project (Pasadena Jaycees)",
          },
          {
            word: "Smithsonian Magazine",
            href: "https://www.smithsonianmag.com/science-nature/in-altadena-residents-look-to-native-plants-to-help-buffer-homes-from-fire-and-clean-up-toxic-contaminants-180987512/",
            ariaLabel:
              "Open Amber X. Chen, \u201CAfter the L.A. Fires, Locals Turn to Native Plants to Help Shield Homes From Flames and Clean Contaminated Soil\u201D \u2014 Smithsonian Magazine, 2025",
          },
        ],
      },

      {
        type: "archive-note",
        archiveStatus: "partial",
        archiveNote:
          "Photographs from the 1924 San Gabriel fire (USC), the 1933\u20131935 sequence of Mt Lukens, Brown Mtn, and La Vi\u00f1a fires (Altadena Heritage; UCLA Daily News Negatives; Herald Examiner Collection at LAPL; Los Angeles Times Photographic Collection at UCLA), the 1959 Valley Times night-fire image (LAPL), and ecology references from the Wieslander Vegetation Type Mapping Collection (UC Berkeley) and the National Park Service. Recovery references: The Great Altadena Poppy Project; Amber X. Chen, \u201CAfter the L.A. Fires, Locals Turn to Native Plants\u2026\u201D (Smithsonian Magazine, 2025). Additional events referenced in text \u2014 the 1954 Eaton Wash Dam fire survey (USC), the 1993 fires, Luis Sinco\u2019s 2009 Station Fire (Los Angeles Times), and the 2025 Eaton Fire \u2014 are part of the same returning record but not reproduced here.",
      },
    ],
  },
  {
    id: "closest-images",
    slug: "closest-images",
    title: "The Closest Images We Found",
    subtitle:
      "Fair Oaks Ranch, Chinese agricultural labor, and the contour of an archival absence.",
    threadLabel: "Subthread \u2014",
    category: "Archive Process",
    summary:
      "Photographs from Fair Oaks Ranch offer the nearest visual evidence we found of Chinese agricultural laborers in the San Gabriel foothills during the same period as the deodar planting on Christmas Tree Lane.",
    openingImage:
      "/images/fair-oaks/cranks-ranch-grape-picking.png",
    openingImageCaption:
      "Grape Picking, Cranks\u2019 Ranch \u2014 a foothill vineyard scene from the 1880s, the same kind of operation and labor Fair Oaks Ranch was photographed performing.",
    openingImageDate: "1880s",
    openingImageInstitution: "The Huntington Library Collections",
    portalImage: "/images/fair-oaks/cranks-ranch-grape-picking.png",
    sections: [
      { type: "heading", content: "The Same Foothills, the Same Decade" },
      {
        type: "text",
        content:
          "The Fair Oaks Ranch was another property in the same San Gabriel foothills, from the same era, tied to the same kind of hard agricultural labor. It left photographs: workers picking grapes, drying apricots in the sun.",
      },
      {
        type: "text",
        content:
          "And then these: Chinese men at work, or standing and facing the camera with the particular stillness of someone who knows they are being photographed and is uncertain what for. The adobe house where they would sleep.",
      },

      { type: "heading", content: "What the Photographs Show" },
      {
        type: "image",
        imagePath: "/images/fair-oaks/fair-oaks-grape-picking-1.png",
        imageCaption:
          "Fair Oaks Ranch \u2014 Chinese picking grapes. A worker stands facing the camera at the edge of the vine row, baskets and tools around him.",
        imageDate: "c. 1885",
        imageInstitution: "The Huntington Library Collections",
      },
      {
        type: "image",
        imagePath: "/images/fair-oaks/fair-oaks-grape-picking-2.png",
        imageCaption:
          "Fair Oaks Ranch \u2014 Chinese picking grapes. A worker stands beside a loaded wagon at the edge of the vineyard, the San Gabriel foothills rising behind.",
        imageDate: "c. 1885",
        imageInstitution: "The Huntington Library Collections",
      },
      {
        type: "image",
        imagePath: "/images/fair-oaks/fair-oaks-adobe-house.png",
        imageCaption:
          "Fair Oaks Ranch \u2014 Adobe house of Chinese help. Cyanotype reproduction from the Crank papers; the original print is dated 1894 with notes added in 1936.",
        imageDate: "c. 1894",
        imageInstitution: "The Huntington Library Collections",
      },
      {
        type: "image",
        imagePath: "/images/fair-oaks/fair-oaks-chinese-man-adobe.png",
        imageCaption:
          "Fair Oaks Ranch \u2014 Chinese man before adobe house. Cyanotype reproduction from the Crank papers; the original print is dated 1894 with notes added in 1936.",
        imageDate: "c. 1894",
        imageInstitution: "The Huntington Library Collections",
      },

      { type: "heading", content: "A Nearby Presence" },
      {
        type: "text",
        content:
          "Just as with the \u201CChinamen\u201D mentioned in the Sphinx Ranch journals, we do not know if these men are connected in any direct way to the people who planted the deodars. But they are the closest images we found: Chinese agricultural laborers in the San Gabriel foothills in the 1880s.",
      },
      {
        type: "text",
        content:
          "They are the contour of an archival absence: documents that prove a presence the archive was not designed to hold.",
      },
      {
        type: "archive-note",
        archiveStatus: "partial",
        archiveNote:
          "Five photographs of Chinese agricultural labor in the San Gabriel foothills, c. 1880s\u20131890s. Huntington Library Collections (Cranks\u2019 Ranch and Fair Oaks Ranch / Crank papers). No direct connection to Christmas Tree Lane confirmed. They document a nearby presence, not the planting itself.",
      },
    ],
  },
  {
    id: "sphinx-ranch-journals",
    slug: "sphinx-ranch-journals",
    title: "The Sphinx Ranch Journals",
    subtitle:
      "Seven surviving pages from the 1879\u20131881 daybook of an Altadena ranch adjacent to the deodars \u2014 meticulous about weather, harvest, and accounts, and, on a handful of lines, noting the presence of Chinese workers. With the Allen family imagery the same record kept alongside the journals.",
    threadLabel: "Subthread \u2014",
    category: "Archive Process",
    summary:
      "Seven pages from the 1879\u20131881 Sphinx Ranch journals, held in the Benjamin Eaton collection at the Huntington Library: a granular daybook of an Altadena foothill operation. Several pages mention \u201CChinamen\u201D at work in the same period and landscape as the deodars on Christmas Tree Lane.",
    openingImage: "/images/sphinx-ranch/sphinx-ranch-spnb.jpg",
    openingImageCaption:
      "Open meadow at Sphinx Ranch, Altadena.",
    openingImageInstitution:
      "Security Pacific National Bank Collection \u2014 Los Angeles Public Library",
    portalImage: "/images/sphinx-ranch/sphinx-ranch-spnb.jpg",
    sections: [
      { type: "heading", content: "The Pages We Have" },
      {
        type: "text",
        content:
          "The Sphinx Ranch journals run from 1878 to 1883 in the Benjamin Eaton collection at the Huntington Library. They are meticulous: weather and rainfall, harvest yields, equipment purchases, water use, livestock condition, visitors\u2019 names, inventories of tools. On a small number of lines across these pages, the journal also notes the presence of \u201CChinamen\u201D at work in the same foothill landscape, in the same years, that the deodars on Christmas Tree Lane were being planted.",
      },
      {
        type: "text",
        content:
          "These were not necessarily the same workers who planted the deodars. We cannot know if they were connected to those people at all. But it was a partial recovery, and a partial victory.",
      },

      { type: "heading", content: "Journal Pages" },
      {
        type: "text",
        content:
          "These pages from the Sphinx Ranch journals record nearby Chinese workers in the same foothill landscape and period. They do not prove who planted the deodars, but they mark a nearby presence.",
      },
      {
        type: "pdf-gallery",
        pdfItems: [
          {
            title: "Sphinx Ranch Journal \u2014 1879 Cash Account",
            dateRange: "January 1879",
            caption:
              "Cash account page mentioning \u201CChinamen\u201D workers. Benjamin Eaton collection, Huntington Library.",
            src: "/sphinx-ranch-journals/1879-cash-account.pdf",
          },
          {
            title: "Sphinx Ranch Journal \u2014 November 3\u20135, 1879",
            dateRange: "November 3\u20135, 1879",
            caption:
              "Three consecutive days of weather, work, and account; \u201CChinamen\u201D noted at work. Benjamin Eaton collection, Huntington Library.",
            src: "/sphinx-ranch-journals/1879-nov-3-5.pdf",
          },
          {
            title: "Sphinx Ranch Journal \u2014 December 4\u20136, 1879",
            dateRange: "December 4\u20136, 1879",
            caption:
              "Early-winter entries; \u201CChinamen\u201D noted at work. Benjamin Eaton collection, Huntington Library.",
            src: "/sphinx-ranch-journals/1879-dec-4-6.pdf",
          },
          {
            title: "Sphinx Ranch Journal \u2014 December 22\u201324, 1879",
            dateRange: "December 22\u201324, 1879",
            caption:
              "The week of Christmas; \u201CChinamen\u201D noted at work. Benjamin Eaton collection, Huntington Library.",
            src: "/sphinx-ranch-journals/1879-dec-22-24.pdf",
          },
          {
            title:
              "Sphinx Ranch Journal \u2014 December 29, 1879 \u2014 January 1, 1880",
            dateRange: "December 29, 1879 \u2014 January 1, 1880",
            caption:
              "The turn into 1880; \u201CChinamen\u201D noted at work. Benjamin Eaton collection, Huntington Library.",
            src: "/sphinx-ranch-journals/1879-dec-29-jan-1.pdf",
          },
          {
            title: "Sphinx Ranch Journal \u2014 March 21\u201323, 1881",
            dateRange: "March 21\u201323, 1881",
            caption:
              "Spring entries; \u201CChinamen\u201D noted at work. Benjamin Eaton collection, Huntington Library.",
            src: "/sphinx-ranch-journals/1881-march-21-23.pdf",
          },
          {
            title: "Sphinx Ranch Journal \u2014 June 13\u201315, 1881",
            dateRange: "June 13\u201315, 1881",
            caption:
              "Early-summer entries; \u201CChinamen\u201D noted at work. Benjamin Eaton collection, Huntington Library.",
            src: "/sphinx-ranch-journals/1881-june-13-15.pdf",
          },
        ],
      },

      { type: "heading", content: "What the Pages Show" },
      {
        type: "text",
        content:
          "Read together, these pages give a granular picture of a foothill ranch operation \u2014 the daily weather, the stock, the visitors, the money. They also give a picture of how the record was kept: precise about property, careful about accounts, and, where Chinese labor appears, naming the workers only by the category \u201CChinamen\u201D rather than by name. The journals\u2019 attention to detail is the same attention that produced the gap.",
      },

      { type: "heading", content: "The Family the Record Kept" },
      {
        type: "text",
        content:
          "Alongside the journals, the institutional record around Sphinx Ranch keeps the Allen family in some detail \u2014 the household on the front steps in 1887, the dining room set for Christmas, the bungalow with its arranged garden. These are the images the archive made it easy to find. They are the counterpart to the unnamed workers in the daybook, and a measure of what the same record-keeping considered worth preserving.",
      },
      {
        type: "image",
        imagePath: "/images/archive-keeps/allen-family-sphinx-ranch-1887.png",
        imageCaption:
          "The Allen family posed on the front steps of their Sphinx Ranch house, Altadena.",
        imageDate: "1887",
        imageInstitution:
          "Security Pacific National Bank Collection, Los Angeles Public Library",
      },
      {
        type: "image",
        imagePath: "/images/archive-keeps/allen-dining-room-christmas-day.png",
        imageCaption:
          "The Allen family dining room set for Christmas Day, with garlanded chandeliers and a fully laid table.",
        imageDate: "n.d.",
        imageInstitution:
          "Robert H. Peterson, Altadena\u2019s Golden Years, 1976",
      },
      {
        type: "image",
        imagePath: "/images/archive-keeps/fs-allen-bungalow-altadena.png",
        imageCaption:
          "Exterior view of the F. S. Allen bungalow, Altadena \u2014 a two-story stucco house with a pergola and arranged garden in the foreground.",
        imageDate: "n.d.",
        imageInstitution:
          "University of Southern California Special Collections",
      },

      {
        type: "archive-note",
        archiveStatus: "partial",
        archiveNote:
          "Sphinx Ranch journals, 1878\u20131883, Benjamin Eaton collection, Huntington Library. No direct connection to Christmas Tree Lane confirmed. The journals document adjacent operations and name Chinese workers only as \u201CChinamen.\u201D A further page from July 26\u201328, 1880 is referenced in our notes but is not yet reproduced here. Allen family images: Security Pacific National Bank Collection (LAPL); Robert H. Peterson, Altadena\u2019s Golden Years (1976); USC Special Collections.",
      },
    ],
  },

  {
    id: "imaginaries-and-utopias",
    slug: "imaginaries-and-utopias",
    title: "Imaginaries and Utopias",
    subtitle:
      "Altadena has repeatedly attracted projected futures: railways into the mountains, modernist domestic experiments, cinematic backdrops, artist compounds, and dreams of what the landscape could become.",
    threadLabel: "Subthread —",
    category: "Imagination",
    summary:
      "From Mount Lowe's railway and Neutra's Beard House to Hollywood backdrops and Zorthian's artist compound, this thread follows Altadena as a landscape repeatedly used to project possible worlds.",
    openingImage:
      "/images/imaginaries-and-utopias/mount-lowe-first-railway-car-1893.png",
    openingImageCaption:
      "First Mount Lowe Railway car to leave Altadena for Rubio Canyon.",
    openingImageInstitution:
      "University of Southern California Digital Library \u2014 July 4, 1893",
    portalImage:
      "/images/imaginaries-and-utopias/mount-lowe-first-railway-car-1893.png",
    sections: [
      { type: "heading", content: "A Landscape for Projection" },
      {
        type: "text",
        content:
          "The landscape has attracted projectors of many kinds. Altadena has been imagined through real estate schemes, mountain tourism, modernist domestic experiments, film sets, and artist-built worlds. Each projection used the same foothill landscape differently, turning it into a resort, a home, a backdrop, or a private utopia.",
      },

      { type: "heading", content: "Mount Lowe" },
      {
        type: "text",
        content:
          "In 1893, entrepreneur Thaddeus Lowe built an electric railway up the side of the San Gabriel Mountains above Altadena, carrying tourists to resort hotels where they could sleep above the clouds. The mountain became democratic in one sense: accessible to anyone who could pay the fare. The railway closed in 1938. Its ruins are reachable today by trail from the top of Lake Avenue: a Victorian utopia visible as fragments from the street below.",
      },
      {
        type: "image",
        imagePath:
          "/images/imaginaries-and-utopias/mount-lowe-first-railway-car-1893.png",
        imageCaption:
          "First Mount Lowe Railway car to leave Altadena for Rubio Canyon.",
        imageDate: "July 4, 1893",
        imageInstitution:
          "University of Southern California Digital Library",
      },

      { type: "heading", content: "Modernist Domestic Futures" },
      {
        type: "text",
        content:
          "In 1934, architect Richard Neutra built the Beard House in Altadena, a modernist glass-and-steel domestic ideal. It imagined the house as a new kind of environment: transparent, hygienic, open to light, and ordered by modern life. If the Woodburys' deodar avenue projected an Italianate estate onto the foothills, Neutra's house projected another future onto the same landscape.",
      },
      {
        type: "image",
        imagePath:
          "/images/imaginaries-and-utopias/beard-house-altadena-1934.jpg",
        imageCaption:
          "Beard House, Altadena, California \u2014 architectural drawing.",
        imageDate: "1934",
        imageInstitution:
          "University of California, Los Angeles Library Digital Collections",
      },
      {
        type: "image",
        imagePath:
          "/images/imaginaries-and-utopias/richard-neutra-with-beard-house-photo-1935.png",
        imageCaption:
          "Architect Richard J. Neutra holding a photograph of the Beard House, Los Angeles.",
        imageDate: "1935",
        imageInstitution:
          "University of California, Los Angeles Library Digital Collections",
      },

      { type: "heading", content: "Altadena as Backdrop" },
      {
        type: "text",
        content:
          "For decades, Hollywood used Altadena's streets as an unnamed backdrop for other people's stories. Films and television shows such as Interstellar, Lady Bird, Big Little Lies, Catch Me If You Can, and Beverly Hills 90210 used the trees, houses, and foothill atmosphere without necessarily naming the place. The landscape absorbed these projections without becoming any one of them.",
      },

      { type: "heading", content: "Artist-Built Worlds" },
      {
        type: "text",
        content:
          "The Armenian-American muralist Jirayr Zorthian spent decades building his own compound in the hills above Altadena: a deliberately anti-monumental artist's utopia that is still inhabited. Like Mount Lowe, the Beard House, and the filmic versions of Altadena, Zorthian's compound marks another attempt to make a world within the foothills.",
      },

      { type: "heading", content: "Closing" },
      {
        type: "text",
        content:
          "Each of these imaginaries took shape in the same landscape, layered over one another without ever fully resolving. Each one is the trace of a different dream of what this place could be. Altadena has always been, among other things, a place where people came to imagine.",
      },
    ],
  },
  {
    id: "tongva-map-1962",
    slug: "tongva-map-1962",
    title: "The 1962 Tongva Map",
    threadLabel: "Subthread —",
    category: "Indigenous Knowledge",
    status: "in-preparation",
    summary:
      "A single cartographic source — its making, its inheritances, and what it does and does not place in the San Gabriel foothills.",
    sections: [],
  },
  {
    id: "poppies",
    slug: "poppies",
    title: "Poppies",
    subtitle:
      "Dormant memory, the Altar Cloth of San Pasqual, and what bloomed after the Eaton Fire.",
    threadLabel: "Subthread \u2014",
    category: "Landscape",
    summary:
      "California poppies as a native return \u2014 what blooms after fire, what the postwar landscape industry sold, and what the hills remember.",
    portalImage: "/images/poppies/poppies-portal-mountains.png",
    openingImage: "/images/poppies/poppy-field-color-lantern-slide.png",
    openingImageCaption:
      "Poppy field at the foot of the San Gabriels \u2014 hand-tinted lantern slide.",
    openingImageDate: "c. 1900",
    openingImageInstitution: "Lantern-slide collection",
    sections: [
      { type: "heading", content: "Dormant Memory in the Soil" },
      {
        type: "text",
        content:
          "We can recover, somehow, a part of the soil\u2019s memory: beneath what the fire has passed through, poppy seeds lie dormant. They have been waiting longer than the suppression policy.",
      },

      { type: "heading", content: "The Altar Cloth of San Pasqual" },
      {
        type: "text",
        content:
          "Before the subdivision, Altadena was known as the \u201CAltar Cloth of San Pasqual\u201D \u2014 a name given, it is said, by Spanish explorers, because California poppies covered the land so densely they were visible from the sea.",
      },
      {
        type: "image",
        imagePath: "/images/poppies/poppyfield-mount-lowe.png",
        imageCaption:
          "\u201CPoppyfield, Mount Lowe\u201D \u2014 handwritten caption on a glass-plate negative.",
        imageInstitution:
          "Natural History Museum of Los Angeles County",
      },
      {
        type: "text",
        content:
          "Early photographs show families gathering them in armfuls, standing waist-deep in gold at the foot of the mountains.",
      },
      {
        type: "image",
        imagePath:
          "/images/poppies/poppy-fields-near-altadena-figures.png",
        imageCaption:
          "\u201CPoppy fields near Altadena\u201D \u2014 figures standing in the bloom, handwritten caption beneath the print.",
        imageInstitution: "Album print, archival collection",
      },

      { type: "heading", content: "Poppies as Promotion" },
      {
        type: "text",
        content:
          "These images also served as good advertising for the Mount Lowe Railway. The same fields that made the foothills sacred made them legible as scenery, then as destination, then as real estate. The poppy was a flower and a brochure at once.",
      },
      {
        type: "image",
        imagePath:
          "/images/poppies/field-of-poppies-mt-lowe-postcard.png",
        imageCaption:
          "\u201CField of Poppies. Foot of Mt. Lowe, California \u2014 On the Road of a Thousand Wonders.\u201D Postcard no. 6605.",
        imageDate: "c. 1900\u20131915",
        imageInstitution: "Mount Lowe Railway promotional postcard",
      },

      { type: "heading", content: "Under Pavement and Houses" },
      {
        type: "text",
        content:
          "The poppies disappeared under pavement and houses. The hills kept their seed bank anyway, beneath the lawns and the asphalt, waiting for the kind of disturbance the subdivision had been built to prevent.",
      },
      {
        type: "image",
        imagePath: "/images/poppies/poppy-field-foothills-377.png",
        imageCaption:
          "A single house at the edge of the bloom \u2014 the foothills before subdivision filled the meadow. Negative no. 377.",
        imageInstitution: "Archival glass-plate negative",
      },

      { type: "heading", content: "Return After the 2025 Fire" },
      {
        type: "text",
        content:
          "After the 2025 fire, Ren\u00e9 Amy, who had lost his own home, sowed 250 million poppy seeds across the fire-scarred lots. The poppies bloomed in spring 2026.",
      },
      {
        type: "text",
        content:
          "The Great Altadena Poppy Project documented the reseeding effort, and Smithsonian Magazine later reported on the turn toward native plants after the fires.",
        inlineExternalLinks: [
          {
            word: "The Great Altadena Poppy Project",
            href: "https://pasadenajaycees.org/poppy/",
            ariaLabel:
              "Open The Great Altadena Poppy Project (Pasadena Jaycees)",
          },
          {
            word: "Smithsonian Magazine",
            href: "https://www.smithsonianmag.com/science-nature/in-altadena-residents-look-to-native-plants-to-help-buffer-homes-from-fire-and-clean-up-toxic-contaminants-180987512/",
            ariaLabel:
              "Open Amber X. Chen, \u201CAfter the L.A. Fires, Locals Turn to Native Plants to Help Shield Homes From Flames and Clean Contaminated Soil\u201D \u2014 Smithsonian Magazine, 2025",
          },
        ],
      },

      { type: "heading", content: "Dormancy, Disturbance, Return" },
      {
        type: "text",
        content:
          "Poppy seeds lie dormant in the soil for years, waiting for the disturbance that opens them. Fire is their condition, here again. Each thing waits for what will make it possible.",
      },

      {
        type: "archive-note",
        archiveStatus: "partial",
        archiveNote:
          "Historical poppy-field photographs reproduced on this page are drawn from public archival holdings including Poppy Field, Mount Lowe (Seaver Center for Western History Research, Los Angeles County Museum of Natural History); Charles Pierce, Altadena poppy field with, possibly, the Forsyth home (USC Digital Library); Poppy field near Echo Mountain in Altadena (USC Digital Library); Postcard of a poppy field at the foot of Mt. Lowe, 1893\u20131900 (Department of Archives and Special Collections, William H. Hannon Library, Loyola Marymount University); and The Poppy Fields of Altadena, California, between 1959\u20131960 (Henry Peabody Collection, Department of the Interior, National Park Service). Specific attribution per image is approximate where the original caption was handwritten or the source plate was unmarked. Recovery references: The Great Altadena Poppy Project; Amber X. Chen, \u201CAfter the L.A. Fires, Locals Turn to Native Plants to Help Shield Homes From Flames and Clean Contaminated Soil\u201D (Smithsonian Magazine, 2025).",
      },
    ],
  },
];
