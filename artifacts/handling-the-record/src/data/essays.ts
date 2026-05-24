export type EssaySectionType =
  | "text"
  | "pull-quote"
  | "image"
  | "archive-note"
  | "researcher";

export type ArchiveStatus = "ghost" | "confirmed" | "partial" | "field-note";

export interface EssaySection {
  type: EssaySectionType;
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

export interface Essay {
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
  portalPlacementAfter: string;
  sections: EssaySection[];
  returnToSceneId?: string;
}

export const essays: Essay[] = [
  // ── 1. Imagined Altadenas ─────────────────────────────────────────────────
  {
    id: "imagined-altadenas",
    slug: "imagined-altadenas",
    title: "Imagined Altadenas",
    subtitle: "Fantasy, fiction, and the landscape that kept being projected onto.",
    threadLabel: "Thread 5",
    summary:
      "Altadena has repeatedly been imagined from elsewhere: through real estate fantasy, Western myth, speculative fiction, and disaster futures.",
    openingImage: "/images/deodar-himalaya/illustration-de-fabeck-1864.jpeg",
    openingImageCaption: "Botanical illustration of deodar trees in the Himalaya",
    openingImageAuthor: "Frederick William Alexander de Fabeck",
    openingImageDate: "1864",
    openingImageInstitution: "Bengal Rare Books Society of India",
    portalImage: "/images/deodar-himalaya/illustration-de-fabeck-1864.jpeg",
    portalPlacementAfter: "02-d",
    sections: [
      {
        type: "text",
        content:
          "The Woodbury brothers were not the only people to project an imagined elsewhere onto the Altadena foothills. The landscape attracted a particular kind of settler imagination — one that arrived with a picture already formed and proceeded to impose it.\n\nJohn P. Woodbury traveled to Italy, saw deodar cedars in a park, and imagined a California boulevard. His brother Frederick ordered the seeds and planted them. Both men imagined something that was not yet there and worked to make it real. This is one mode of Altadena's history: a series of imported visions, each requiring labor to realize.",
      },
      {
        type: "text",
        content:
          "In 1907, novelist Zane Grey moved to a Mediterranean Revival-style home a few streets away from Christmas Tree Lane. Grey is known for popularizing the Western genre through novels that mythologized the American frontier. He wrote many of his most popular novels while living in Altadena — crafting imaginaries of individuals changed by the West's lawlessness and challenging conditions.",
      },
      {
        type: "pull-quote",
        quote: "In Altadena, I have found those qualities that make life worth living.",
        attribution:
          "Attributed to Zane Grey. Traced to Thomas H. Pauly, Zane Grey: His Life, His Adventures, His Women (2005). [Provenance note] We traced this quote to a 2005 biography drawing on unpublished materials. The exact original source has not been independently confirmed.",
      },
      {
        type: "text",
        content:
          "Grey was born in Ohio and later lived in Pennsylvania before moving to California. His writings turn to the recent past to build mythologies and imagine the West as a vehicle for transformation. The landscape of Altadena — its foothills, its imported trees, its climate — served his imagination as the setting for a particular American story: the frontier as a proving ground.\n\nWhat Grey did not write about was the labor that sustained the landscape he admired. The Mexican ranch workers, the Chinese agricultural laborers, the Japanese gardeners who shaped these gardens and foothills — they were not characters in his imagining of the West.",
      },
      {
        type: "text",
        content:
          "Author Octavia Butler also lived in Altadena — in a home she bought for herself and her mother, who had worked incredibly hard raising and supporting her. In 1995, Butler became the first science fiction writer to receive a MacArthur \"Genius\" Fellowship.\n\nHer 1993 novel Parable of the Sower is set in a dystopian 2020s California devastated by climate change. The novel begins in Robledo — a fictional version of Altadena. Butler wrote most of the book while living here, and the scenery is grounded in California's network of highways and coastal landscapes as the characters trek from LA County to Northern California.\n\nBefore our academic quarter began, our cohort read this book. We grounded our study of care, space, and disaster in this pertinent tale of community, power, and strength.",
      },
      {
        type: "archive-note",
        archiveStatus: "confirmed",
        archiveNote:
          "Octavia Butler's papers at the Huntington Library, San Marino. Her collection includes unpublished manuscripts, notecards, photographs, and essays. Sarahy, who visited the Huntington for this project, also worked with these papers — seeing Butler's handwritten edits is its own kind of archival encounter.",
      },
      {
        type: "text",
        content:
          "Butler's Altadena is not Grey's Altadena. Where Grey saw a proving ground for American individualism, Butler imagined Altadena as the last community — a neighborhood that survives because its residents build trust across racial and economic lines in a collapsing world.\n\nBoth writers imagined from and about this place. Their imaginaries are radically different. Both required a landscape that had already been shaped by labor those imaginaries did not include.",
      },
      {
        type: "text",
        content:
          "Butler's science fiction influence can be traced in later works on disaster, community, and environment, including Solitude by Martine Syms — also from Altadena. Syms' 2015 work ends with her protagonist reading aloud to a group of community members, starting with a nod to Altadena's \"qualities that make life worth living\" — the same phrase attributed to Grey, now reframed and reclaimed.",
      },
      {
        type: "pull-quote",
        quote:
          "Every imagined landscape requires labor. The labor required to build the Christmas Tree Lane of the real estate imagination was provided by workers the imagination did not include.",
        attribution: "Project research note",
      },
    ],
    returnToSceneId: "03-a",
  },

  // ── 2. Land and Its Claims ────────────────────────────────────────────────
  {
    id: "land-and-claims",
    slug: "land-and-claims",
    title: "Land and Its Claims",
    subtitle: "From Tongva territory to Spanish rancho to survey line to redlining.",
    threadLabel: "Thread 1",
    summary:
      "Before the seeds arrived, the land had already been surveyed, claimed, divided, and converted into property.",
    openingImage: "/images/christmas-tree-lane/ctl-daytime-mountains.jpg",
    openingImageCaption: "Santa Rosa Avenue looking north",
    openingImageInstitution:
      "Security Pacific National Bank Collection — Los Angeles Public Library",
    portalImage: "/images/christmas-tree-lane/ctl-daytime-mountains.jpg",
    portalPlacementAfter: "04-b",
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
          "[Tongva oral traditions and archaeological evidence; written documentation of prior claims is colonial in origin and treats the prior claimants as objects of, rather than participants in, their own history.]",
      },
      {
        type: "text",
        content:
          "The land that became Altadena changed hands multiple times in the decades between the Mexican-American War and the Woodbury purchase. Benjamin Wilson. John Griffin. Benjamin Eaton — who developed water infrastructure from the Arroyo Seco and Eaton Canyon, the act that would eventually lend his name to the fire of January 2025. Each transaction was a legal document, a deed, a title transfer in the language of American property law.\n\nNone of them acknowledged that the land had its own prior claimants, or that those claimants had managed it continuously for thousands of years.",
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
          "In the 1930s, the federal Home Owners' Loan Corporation produced color-coded maps of cities across the United States. Areas described as racially mixed were shaded red: no federally backed mortgage would flow there. This practice structured American cities for generations.\n\nAltadena's map was not uniformly red. Portions of the community — particularly West Altadena, where the soil was less expensive and the geography less desirable — were accessible to Black buyers in ways that neighboring Pasadena was not. This was not generosity. It was the residue of the Woodburys' failed dream: the land nobody had finished wanting.",
      },
      {
        type: "text",
        content:
          "The line that had begun as a surveyor's pencil stroke in the 1840s — Lake Avenue — became, in the twentieth century, a de facto racial boundary. West of Lake was accessible, and therefore where Black families came when elsewhere was closed.\n\nThe same geography that shaped the planting of the deodars in 1885 continued to shape who could live in Altadena a century later. The archive of land is thorough. The archive of displacement is not.",
      },
    ],
    returnToSceneId: "05-a",
  },

  // ── 3. The Sphinx Ranch Journals ─────────────────────────────────────────
  {
    id: "sphinx-ranch-journals",
    slug: "sphinx-ranch-journals",
    title: "The Sphinx Ranch Journals",
    subtitle: "What nearby records held, and what they withheld.",
    threadLabel: "Thread 2",
    summary:
      "Nearby ranch journals offer partial traces of Chinese workers, but not definitive names for the deodar planters.",
    openingImage: "/images/deodar-himalaya/herbarium-janaki-1999.jpg",
    openingImageCaption: "Cedrus deodara herbarium specimen",
    openingImageAuthor: "Janaki Ammal",
    openingImageDate: "1999",
    openingImageInstitution: "Botanical Research Laboratory, Jammu & Kashmir",
    portalImage: "/images/deodar-himalaya/herbarium-janaki-1999.jpg",
    portalPlacementAfter: "05-d",
    sections: [
      {
        type: "text",
        content:
          "At the Huntington Library in San Marino, the Sphinx Ranch journals run from 1878 to 1883. They belong to the collection of Benjamin Eaton — the same Benjamin Eaton who developed the water infrastructure from Eaton Canyon that would eventually lend his name to the fire of January 2025.\n\nThe journals are meticulous. They document weather conditions on a near-daily basis: temperature readings, rainfall amounts, the character of the wind. They record harvest yields, grape varieties, equipment purchases, water usage, and the arrival and departure of goods.",
      },
      {
        type: "text",
        content:
          "They record the names of visitors. They note the condition of livestock. They contain careful inventories of tools and provisions. They are, in short, the record of a ranch managed by someone who believed in writing things down.\n\nThey do not record labor.",
      },
      {
        type: "pull-quote",
        quote:
          "The absence is consistent. The journals record everything the owner considered worth recording. Labor was not among those things.",
        attribution: "Project research note, Huntington Library visit",
      },
      {
        type: "text",
        content:
          "The Sphinx Ranch and the Woodbury property were neighboring operations in the same foothill landscape. Chinese agricultural laborers are documented — through census records, newspaper accounts, and occasional ranch correspondence — as present in the San Gabriel foothills during this period. They worked on vineyards, orchards, and ranch operations throughout the region.\n\nBut the journals do not name them. The journals do not record wages paid to workers. They record the results of work — the harvest, the condition of the vines, the state of the land — without recording the people whose labor produced those results.",
      },
      {
        type: "archive-note",
        archiveStatus: "partial",
        archiveNote:
          "Sphinx Ranch journals, 1878–1883, Huntington Library. No direct connection to Christmas Tree Lane or the deodar planting confirmed. The journals document operations adjacent in time and geography to the Woodbury planting but do not name the workers involved in either operation.",
      },
      {
        type: "text",
        content:
          "What the journals give us is a landscape of labor without laborers. The grapes were picked. The water was moved. The land was shaped. Someone did this work. The archive records what was produced without recording who produced it.\n\nThis is not unique to the Sphinx Ranch journals. It is a structural feature of the kind of record-keeping that was done in the California foothills in the 1870s and 1880s: thorough about property, thorough about production, silent about the people who made production possible.",
      },
      {
        type: "text",
        content:
          "We came to the Sphinx Ranch journals hoping to find a name — any name — that could anchor the phrase \"of Chinese and Spanish descent\" to a person. We did not find one. What we found instead was a picture of how the archive works: what it preserves, what it considers worth preserving, and who falls outside both categories.\n\nThe absence in the Sphinx Ranch journals is the same absence that appears in the document about the Christmas Tree Lane planting. It is a structural silence, not an accident.",
      },
    ],
    returnToSceneId: "06-a",
  },

  // ── 4. The Black Community and the Archive's Silence ─────────────────────
  {
    id: "black-altadena-archive-silence",
    slug: "black-altadena-archive-silence",
    title: "The Black Community and the Archive's Silence",
    subtitle: "Archival absence does not end in 1885.",
    threadLabel: "Thread 4",
    summary:
      "The archival silence around Chinese labor opens onto a broader problem: what official and digital archives fail to preserve about Altadena's Black community.",
    openingImage: "/images/christmas-tree-lane/ctl-spnb-c1930.jpg",
    openingImageCaption: "Altadena's Christmas Tree Lane, c. 1930",
    openingImageDate: "c. 1930",
    openingImageInstitution:
      "Security Pacific National Bank Collection — Los Angeles Public Library",
    portalImage: "/images/christmas-tree-lane/ctl-spnb-c1930.jpg",
    portalPlacementAfter: "07-d",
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
          "Searching \"Black community Altadena\" across the digital collections we consulted returned almost nothing. The archives were not designed to document it. The emptiness of a search result is itself a form of evidence — evidence of what the archive was built to preserve, and what it was not.",
      },
      {
        type: "archive-note",
        archiveStatus: "ghost",
        archiveNote:
          "[Partial trace] Calisphere search: 'black community Altadena' — results minimal. The absence of digital documentation does not mean the absence of history; it means the absence of digitization, of collection, of institutional priority.",
      },
      {
        type: "text",
        content:
          "The archive's silence about Chinese American laborers in 1885 and its inadequate documentation of the Black community in the twentieth century are not unrelated. They are part of the same structure: an archive built to preserve the histories of those with property and institutional power.\n\nProperty records are thorough. Business records are thorough. Civic celebration — Christmas lights, holiday traditions, the spectacle of Christmas Tree Lane — is thoroughly documented. The lives of the workers who made the landscape and the communities that lived in its margins are not.",
      },
      {
        type: "text",
        content:
          "The Black community of West Altadena built schools, churches, businesses, and a distinct cultural life in the decades between the 1940s and the 1980s. The Eaton Fire of January 2025, which destroyed hundreds of homes in West Altadena, burned through this community's material history as well as its present.\n\nDocumentation is still possible. It is happening now, in oral history projects, community archives, and family collections. But it requires active work — work that the official archive did not do and will not do on its own.",
      },
      {
        type: "pull-quote",
        quote:
          "Documentation is still possible. If you have photographs, letters, or memories of the Black community of Altadena, they matter.",
        attribution: "Project research note",
      },
    ],
    returnToSceneId: "08-a",
  },

  // ── 5. The Closest Images We Found ───────────────────────────────────────
  {
    id: "closest-images",
    slug: "closest-images",
    title: "The Closest Images We Found",
    subtitle: "Visual proxies and the limits of photographic evidence.",
    threadLabel: "Thread 6",
    summary:
      "Photographs from nearby ranches become visual proxies: close to the story, but not proof.",
    openingImage: "/images/deodar-himalaya/watercolour-cone-prinsep-c1862.jpg",
    openingImageCaption: "Watercolour of the cone of Cedrus deodara",
    openingImageAuthor: "Eleanora Prinsep",
    openingImageDate: "c. 1862",
    openingImageInstitution:
      "Cleghorn Collection — Royal Botanic Garden Edinburgh",
    portalImage: "/images/deodar-himalaya/watercolour-cone-prinsep-c1862.jpg",
    portalPlacementAfter: "09-b",
    sections: [
      {
        type: "text",
        content:
          "We did not find photographs of the Chinese or Spanish workers who planted the deodars on Santa Rosa Avenue in 1885. No such photographs appear to exist in any archive we consulted. The archive of Christmas Tree Lane is rich with images of the trees — postcards, newspaper photographs, family pictures taken during holiday light displays — but contains nothing that documents the labor that planted them.",
      },
      {
        type: "text",
        content:
          "When no direct images exist, researchers sometimes turn to visual proxies: photographs that do not show the thing being researched but show something close enough in time, place, or character to let the mind make a connection.\n\nWe looked for the closest images we could find. We searched archives of Chinese agricultural labor in the San Gabriel foothills in the 1880s. We found photographs of grape pickers at Cranks' Ranch and at other foothill operations in roughly the same period.",
      },
      {
        type: "archive-note",
        archiveStatus: "partial",
        archiveNote:
          "These photographs show Chinese agricultural laborers in the San Gabriel foothills, c. 1885. No direct connection to Christmas Tree Lane or the deodar planting confirmed. They document the presence of Chinese labor in the region at the time, not at the specific site.",
      },
      {
        type: "text",
        content:
          "The problem with visual proxies is also their value: they fill a gap without closing it. The photographs of grape pickers at Cranks' Ranch tell us that Chinese agricultural laborers were present in the San Gabriel foothills in the 1880s. They show us faces, postures, tools, and clothing. They allow us to see, however imperfectly, the kind of workers who planted the deodars.\n\nBut they do not show those workers. They show different people in different places doing different work. The gap remains.",
      },
      {
        type: "pull-quote",
        quote:
          "We looked for the closest images we could find. We wanted to see. We could not. We found something near to the thing instead.",
        attribution: "Project research note",
      },
      {
        type: "text",
        content:
          "There is an ethical dimension to using visual proxies. To present a photograph of Chinese grape pickers as a stand-in for the deodar planters risks a kind of substitution — implying that any Chinese laborer can stand in for any other, that the particularity of these individuals does not matter.\n\nWe chose to use these images as a way of making absence visible, not of filling it. They remind us that there were people here, doing this work, leaving marks in a landscape they did not own. They do not tell us who those people were.",
      },
      {
        type: "text",
        content:
          "The closest images we found are not images of the Christmas Tree Lane planting. They are images of what was close: the same region, the same decade, the same kind of labor. The gap between \"close\" and \"this\" is the same gap that runs through the entire archive of this story.\n\nWe are left with the trees. We are left with a phrase. We are left with the work of imagining what the archive chose not to record.",
      },
    ],
    returnToSceneId: "10-a",
  },

  // ── 6. Fire, Water, and the Non-Human Landscape ──────────────────────────
  {
    id: "fire-water-landscape",
    slug: "fire-water-landscape",
    title: "Fire, Water, and the Non-Human Landscape",
    subtitle: "The same ecology that made the fire possible also shaped the survival of the deodars.",
    threadLabel: "Thread 3",
    summary:
      "The same foothill ecology that made the fire possible also shaped the survival of the deodars.",
    openingImage: "/images/christmas-tree-lane/ctl-usc-1931.webp",
    openingImageCaption: "Christmas Tree Lane, 1931",
    openingImageDate: "1931",
    openingImageInstitution: "USC Libraries",
    portalImage: "/images/christmas-tree-lane/ctl-usc-1931.webp",
    portalPlacementAfter: "10-c",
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
          "After the Eaton Fire, the deodar canopy remained largely intact while structures around it burned. The head of the Christmas Tree Lane Association said simply: \"The trees didn't burn and it's not clear why.\"\n\nThis uncertainty is itself significant. The trees' survival was not planned, not expected, and not fully understood. It emerged from the intersection of a particular tree's evolutionary history with a particular fire's behavior in a particular landscape.",
      },
      {
        type: "text",
        content:
          "The foothills receive periodic runoff from the San Gabriel Mountains. The deodar root systems, reaching deep into the alluvial soil, may access groundwater that surface plantings cannot. The trees' survival may be partly hydrological — a consequence of their Himalayan origin meeting the geology of Altadena.\n\nThe Eaton Fire burned through structures, through landscaping, through the material accumulation of a century and a half of settlement. It did not burn through the deodars.",
      },
      {
        type: "text",
        content:
          "The trees are not passive objects of history. Their survival carries information about soil, water, fire, and 140 years of the San Gabriel foothill climate. The rings inside their trunks record droughts, wet years, cold snaps — a different kind of archive than the ones we consulted.\n\nThis is a kind of archiving that no one planned and no one is responsible for. The trees hold a record of the conditions of their survival. No one chose what they recorded. No one decided what to keep.",
      },
      {
        type: "pull-quote",
        quote:
          "The archive the trees hold is more complete, in some ways, than the archive the humans left. It records the weather of 140 years without deciding that some years were worth preserving and others were not.",
        attribution: "Project research note",
      },
    ],
    returnToSceneId: "11-a",
  },

  // ── 7. Our Experience With the Archive ───────────────────────────────────
  {
    id: "archive-process",
    slug: "archive-process",
    title: "Our Experience With the Archive",
    subtitle: "Boxes, folders, finding aids, handwriting, dead ends, and partial discoveries.",
    threadLabel: "Thread E",
    summary:
      "The project is also about the experience of searching: boxes, folders, finding aids, handwriting, dead ends, and partial discoveries.",
    openingImage: "/images/christmas-tree-lane/ctl-usc-1953.webp",
    openingImageCaption: "Christmas Tree Lane, 1953",
    openingImageDate: "1953",
    openingImageInstitution: "USC Libraries",
    portalImage: "/images/christmas-tree-lane/ctl-usc-1953.webp",
    portalPlacementAfter: "11-c",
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
          "We tried to be clear about the limits of our research. We did not want to fill the gaps with speculation. We wanted to mark the gaps — to make the absence visible without pretending to resolve it. We marked documents that were partial, uncertain, uncatalogued. We noted the ghosts.\n\nThis is a methodological choice with an ethical dimension: to say \"we don't know\" rather than to offer a plausible reconstruction that might feel like knowledge.",
      },
      {
        type: "pull-quote",
        quote:
          "The hardest thing was resisting the urge to give the workers names we did not have. We wanted to. We did not.",
        attribution: "Project research note",
      },
      {
        type: "text",
        content:
          "We are also students and visitors in this story — people who showed up with questions and ten weeks to pursue them. The people whose absence we researched had no such luxury. They came to plant trees, did their work, and were recorded as a phrase in a document no one thought to challenge for 140 years.\n\nWe leave this research aware that our questions are not complete. Some may have no answers left. Some might — if someone with different access, different community connections, or different knowledge pursues them further.",
      },
    ],
    returnToSceneId: "story",
  },
];
