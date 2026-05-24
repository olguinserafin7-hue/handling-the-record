export type SubthreadSectionType =
  | "text"
  | "pull-quote"
  | "image"
  | "archive-note"
  | "researcher"
  | "heading";

export type ArchiveStatus = "ghost" | "confirmed" | "partial" | "field-note";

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
}

export interface Subthread {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  threadLabel: string;
  summary: string;
  openingImage?: string;
  openingImageCaption?: string;
  openingImageAuthor?: string;
  openingImageDate?: string;
  openingImageInstitution?: string;
  portalImage?: string;
  sections: SubthreadSection[];
}

export const subthreads: Subthread[] = [
  // ── 1. The Mountains ──────────────────────────────────────────────────────
  {
    id: "the-mountains",
    slug: "the-mountains",
    title: "The Mountains",
    subtitle: "Water, fire, and the landscape that made Altadena possible.",
    threadLabel: "Subthread A",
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
        type: "text",
        content:
          "In a way, Parable of the Sower was one beginning of this project. Before the academic quarter began, our cohort read the novel as a way to think about care, space, disaster, information, and survival.\n\nButler left her papers to The Huntington, an expansive library, museum, garden, and archive near Altadena. These materials include manuscripts, notecards, photographs, essays, and drafts. Spending time with these materials reveals another kind of archive: not only what a place was, but what futures could be imagined from it.",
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
    summary:
      "Before the seeds arrived, the land had already been surveyed, claimed, divided, and converted into property.",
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
      {
        type: "text",
        content:
          "In the 1930s, the federal Home Owners' Loan Corporation produced color-coded maps of cities across the United States. Areas described as racially mixed were shaded red: no federally backed mortgage would flow there. This practice structured American cities for generations.\n\nAltadena's map was not uniformly red. Portions of the community — particularly West Altadena, where the soil was less expensive — were accessible to Black buyers in ways that neighboring Pasadena was not. This was not generosity. It was the residue of the Woodburys' failed dream: the land nobody had finished wanting.",
      },
      {
        type: "text",
        content:
          "The line that had begun as a surveyor's pencil stroke in the 1840s — Lake Avenue — became, in the twentieth century, a de facto racial boundary. West of Lake was accessible, and therefore where Black families came when elsewhere was closed.\n\nThe same geography that shaped the planting of the deodars in 1885 continued to shape who could live in Altadena a century later.",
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
    subtitle: "Archival absence does not end in 1885.",
    threadLabel: "Subthread E",
    summary:
      "The archival silence around Chinese labor opens onto a broader problem: what official and digital archives fail to preserve about Altadena's Black community.",
    openingImage: "/images/christmas-tree-lane/ctl-spnb-c1930.jpg",
    openingImageCaption: "Altadena's Christmas Tree Lane, c. 1930",
    openingImageDate: "c. 1930",
    openingImageInstitution: "Security Pacific National Bank Collection — Los Angeles Public Library",
    portalImage: "/images/christmas-tree-lane/ctl-spnb-c1930.jpg",
    sections: [
      {
        type: "text",
        content:
          "By the mid-twentieth century, Altadena had become home to a significant Black community — families who had moved into the unincorporated area north of Pasadena, where restrictive covenants that governed neighboring cities were sometimes less rigorously enforced. This community built West Altadena. Their history is almost invisible in the digital archives we searched in 2025.",
      },
      {
        type: "pull-quote",
        quote:
          "The same logic that made the Chinese workers invisible in 1885 made the Black community of Altadena almost invisible in the digital archives we searched in 2025.",
        attribution: "Project research note",
      },
      {
        type: "text",
        content:
          "Searching 'Black community Altadena' across the digital collections we consulted returned almost nothing. The archives were not designed to document it. The emptiness of a search result is itself a form of evidence — evidence of what the archive was built to preserve, and what it was not.",
      },
      {
        type: "archive-note",
        archiveStatus: "ghost",
        archiveNote:
          "Calisphere search: 'black community Altadena' — results minimal. The absence of digital documentation does not mean the absence of history; it means the absence of digitization, of collection, of institutional priority.",
      },
      {
        type: "text",
        content:
          "The Black community of West Altadena built schools, churches, businesses, and a distinct cultural life in the decades between the 1940s and the 1980s. The Eaton Fire of January 2025, which destroyed hundreds of homes in West Altadena, burned through this community's material history as well as its present.",
      },
      {
        type: "pull-quote",
        quote:
          "Documentation is still possible. If you have photographs, letters, or memories of the Black community of Altadena, they matter.",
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
];
