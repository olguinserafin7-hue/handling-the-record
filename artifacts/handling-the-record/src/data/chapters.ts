export interface Chapter {
  id: string;
  number: string;
  label: string;
  title: string;
  body: string[];
  archiveNote: string | null;
  imagePath: string | null;
  sideThreadAfter: string | null;
}

export const chapters: Chapter[] = [
  {
    id: "entry",
    number: "01",
    label: "ENTRY",
    title: "A Street We Did Not Know",
    body: [
      "The research began with surviving deodar cedars. In January 2025, the Eaton Fire moved through Altadena, burning thousands of structures and reshaping the landscape. When the smoke cleared, the trees along Santa Rosa Avenue were still there — massive, dark, persisting. We went to find out why they were planted.",
      "Christmas Tree Lane is one of the oldest living planted landscapes in Los Angeles County. But it arrived in our research almost by accident. We were not looking for a famous street. We were looking for the history underneath one.",
      "What we found was a question about archival process as much as about trees.",
    ],
    archiveNote: "[Field note, 2024] We drove the street before we knew its name.",
    imagePath: "/images/christmas-tree-lane/ctlane-placeholder.png",
    sideThreadAfter: null,
  },
  {
    id: "archive",
    number: "02",
    label: "ENTERING THE ARCHIVE",
    title: "Entering the Archive",
    body: [
      "Archives are not neutral. They are shaped by decisions — what to keep, what to discard, what to catalogue and what to leave in a box. We learned this before we understood it. We felt it first in the gap between what the finding aids promised and what the boxes contained.",
      "We searched digitized collections, county records, newspaper archives, university libraries. We made requests, waited, received folders, photographed pages. Some folders were full. Some were nearly empty. Some items we found were labelled with confident dates. Others had nothing — no name, no year, no place.",
      "We started keeping our own notes about the gaps. That practice — recording absence — became central to the project.",
    ],
    archiveNote: "[Archive note] Several folders listed as relevant contained no material related to labor.",
    imagePath: "/images/archive-process/archive-placeholder.png",
    sideThreadAfter: null,
  },
  {
    id: "botany",
    number: "03",
    label: "BOTANY",
    title: "A Tree from the Himalaya",
    body: [
      "Cedrus deodara takes its name from Sanskrit: deva-dāru, wood of the gods. In the western Himalayas, where it originates, the deodar is a sacred tree — associated with Lord Shiva, with ascetic dwelling, with permanence and shelter. Its wood is rot-resistant, fragrant, and has been prized for building for millennia.",
      "The deodar entered European botanical consciousness through imperial networks. British collectors brought specimens from what is now Pakistan and northern India in the early nineteenth century. By mid-century, it was moving through nursery catalogs in England and France, framed as an ornamental curiosity — exotic, dramatic, and adaptable to temperate climates.",
      "By the time it reached Altadena, it had traveled through networks of imperial botany, commercial nursery trade, and California horticultural enthusiasm. None of that history traveled with the seeds.",
    ],
    archiveNote: null,
    imagePath: null,
    sideThreadAfter: "imagined-altadenas",
  },
  {
    id: "imagination",
    number: "04",
    label: "PROJECTION",
    title: "An Imagined Landscape",
    body: [
      "John P. Woodbury had seen deodars. He had traveled — to India, to the Mediterranean — and returned with an image of what the Altadena foothills could become. He was not alone. The developers and landowners of the 1880s San Gabriel Valley were, almost without exception, men of projection. They looked at land and saw something other than what was there.",
      "This is how many California landscapes were made: by people who arrived with a vision of somewhere else, and who had access to the capital, labor, and land to impose it. The deodar cedar, sacred in the Himalaya, became an ornamental statement in Altadena — a projection of imagined gentility onto a landscape that already held its own histories.",
      "Woodbury imagined trees along Santa Rosa Avenue. He had connections. He made arrangements. He wrote to Washington.",
    ],
    archiveNote: "[Source uncertain] Documentation of Woodbury's travels is partial.",
    imagePath: "/images/imagined-altadenas/woodbury-placeholder.png",
    sideThreadAfter: "land-claims",
  },
  {
    id: "seeds",
    number: "05",
    label: "1883",
    title: "The Seeds, 1883",
    body: [
      "In 1883, seeds arrived in Altadena through the USDA seed network — a federal system that distributed agricultural and horticultural material to settlers and landowners across the growing American West. The network was an instrument of development, connecting Washington to the frontier.",
      "The seeds were deodar cedar. They were planted, tended, and grown into seedlings over the following two years. The archive preserves this part of the story clearly: dates, names, the federal apparatus.",
      "What the archive does not preserve clearly is who tended the seedlings — who watered them, who moved the flats, who watched them grow in the California sun before they were strong enough to plant along the road.",
    ],
    archiveNote: "[Confirmed] USDA seed distribution records, 1883. Available at the National Archives.",
    imagePath: "/images/christmas-tree-lane/seeds-placeholder.png",
    sideThreadAfter: null,
  },
  {
    id: "planting",
    number: "06",
    label: "THE PLANTING",
    title: "The Planting, 1885",
    body: [
      "In 1885, the seedlings were planted along Santa Rosa Avenue in Altadena. The project was organized by Woodbury and a foreman whose name appears in several accounts. The trees were set in the ground at intervals that would eventually produce the cathedral canopy the street is now known for.",
      "A single contemporary account describes the laborers. They are given no names. They are described only as being \"of Chinese and Spanish descent.\"",
      "This is the central fact of our archive encounter: the people who did the physical labor of planting — who dug the holes, who set the root balls, who tamped the earth around each tree — appear in the historical record as a subordinate clause. The archive named the visionary, the foreman, the street. It barely held the workers.",
      "The trees are still there. The names are not.",
    ],
    archiveNote: "[Partial trace] The phrase \"of Chinese and Spanish descent\" appears in one source. We have not found corroborating documentation.",
    imagePath: "/images/christmas-tree-lane/planting-placeholder.png",
    sideThreadAfter: null,
  },
  {
    id: "keeps",
    number: "07",
    label: "WHAT THE ARCHIVE KEEPS",
    title: "What the Archive Keeps",
    body: [
      "The archive was generous with some histories. Property records were easy to find — ranches, subdivisions, deed chains going back to the rancho period. Family photographs of the white landowning families were plentiful. Newspaper accounts celebrated the street, the lights, the annual automobile parades.",
      "Booster literature from the 1890s and 1900s depicted Altadena as a haven of civilized landscape — orange groves, mountain views, deodar-lined avenues. These documents survive in large quantities. They were made to survive. They were made to persuade.",
      "The dining rooms of the landowners were documented. The festive crowds were photographed. Real estate dreams were printed and distributed. The archive kept what the property-owning class wanted to preserve.",
    ],
    archiveNote: null,
    imagePath: "/images/fair-oaks/booster-placeholder.png",
    sideThreadAfter: null,
  },
  {
    id: "loses",
    number: "08",
    label: "WHAT THE ARCHIVE LOSES",
    title: "What the Archive Loses",
    body: [
      "The Chinese American workers who planted the deodars are not named in the sources we found. Their wages are not recorded. Their daily lives during the years they worked the Altadena ranchos are not documented in any collection we accessed.",
      "This is not a neutral absence. In 1882, the Chinese Exclusion Act had been signed into law. Chinese workers in California were subject to legal exclusion, economic displacement, and organized violence. The archive's failure to record their names was not an accident of preservation — it was an extension of the legal and social conditions they lived under.",
      "We could not find photographs of these workers at Christmas Tree Lane. We could not find letters, diaries, or oral history transcripts. We found the edge of their presence in a subordinate clause, in nearby ranch journals, in adjacent documents that suggest without confirming.",
    ],
    archiveNote: "[Archive note] No named records of Chinese workers at Christmas Tree Lane found in collections consulted.",
    imagePath: null,
    sideThreadAfter: "black-altadena",
  },
  {
    id: "journals",
    number: "09",
    label: "THE SPHINX RANCH JOURNALS",
    title: "The Sphinx Ranch Journals",
    body: [
      "Among the partial recoveries: the Sphinx Ranch journals, kept at a nearby property in the Altadena foothills during the same period. The journals record daily operations — workers present, tasks performed, weather, expenses. Chinese workers appear in entries, referred to by first name or by number, without surnames.",
      "These journals do not name the deodar planters. They do not connect directly to Christmas Tree Lane. But they establish the presence of Chinese agricultural workers in the immediate landscape, working the same foothills during the same years. They contour the absence without filling it.",
      "Reading manuscript records is its own kind of archival encounter. The handwriting was difficult. Some pages were water-damaged. Some entries were illegible. We photographed everything and returned to it.",
    ],
    archiveNote: "[Partial trace] Sphinx Ranch journals consulted at [institution placeholder]. Not a definitive connection.",
    imagePath: "/images/sphinx-ranch/journals-placeholder.png",
    sideThreadAfter: null,
  },
  {
    id: "traces",
    number: "10",
    label: "CLOSEST TRACES",
    title: "The Closest Traces",
    body: [
      "In the absence of direct documentation, we looked for the closest archival traces: images and records showing Chinese agricultural labor in the San Gabriel Valley foothills during the 1880s.",
      "We found photographs from nearby citrus groves — Chinese workers in the fields, in the packing houses, along irrigation channels. We found labor contractor records from adjacent ranches. We found census records that documented Chinese residents in Altadena-area households.",
      "We use these records carefully. They do not show Christmas Tree Lane. They do not name the deodar planters. They are the closest we could get — evidence of a presence the archive failed to record directly.",
    ],
    archiveNote: "[Not definitive] These images show Chinese agricultural labor in the San Gabriel Valley c. 1880–1895. No direct connection to Christmas Tree Lane confirmed.",
    imagePath: "/images/fair-oaks/labor-placeholder.png",
    sideThreadAfter: null,
  },
  {
    id: "trees",
    number: "11",
    label: "THE TREES REMAIN",
    title: "The Trees Remain",
    body: [
      "After the Eaton Fire, the deodars were still standing. Massive, smoke-darkened, their lower trunks scorched in some places, but the root systems intact, the canopy recovering. The trees had survived fires before. The deodar cedar is adapted to the fire regimes of the Himalayan foothills — it regenerates, it endures.",
      "We returned to the street after the fire. Walking under the trees, we thought about what they hold: 140 years of growth, the labor of their planting, the aspiration of the developers who imagined this landscape, the names that the archive failed to preserve.",
      "The trees are a kind of archive themselves — not a textual one, not a digital one, but a material record of the work done in 1885. They hold, in their growth rings and their root systems and their continued presence, the labor of people whose names we could not find.",
    ],
    archiveNote: "[Field note, 2025] Post-fire visit, January. The street was passable. The trees were there.",
    imagePath: "/images/christmas-tree-lane/trees-remain-placeholder.png",
    sideThreadAfter: "fire-landscape",
  },
  {
    id: "invitation",
    number: "12",
    label: "AN INVITATION",
    title: "Our Archive, and Yours to Come",
    body: [
      "This project is unfinished. The archive we encountered was unfinished — partial, gapped, weighted toward the property-owning class. Our own research is partial too. We are students and visitors working with humility.",
      "We do not know who planted the deodars. We know the phrase: \"of Chinese and Spanish descent.\" We know the foreman's name. We know the trees. We do not know the workers.",
      "We are asking: who else has looked? What have you found? What remains in family collections, in community spaces, in unprocessed boxes in garages and basements? What oral histories have been passed down? What photographs have never been submitted to an institution?",
      "This archive is open. We are adding to it. We invite you to add to it too.",
    ],
    archiveNote: null,
    imagePath: null,
    sideThreadAfter: null,
  },
];
