export interface PullThreadPanel {
  id: string;
  kind: "intro" | "beat" | "outro";
  eyebrow?: string;
  title?: string;
  body?: string;
  caption?: string;
  image?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
}

export interface PullThreadModule {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  panels: PullThreadPanel[];
}

export const pullThreads: Record<string, PullThreadModule> = {
  "imagined-altadenas": {
    slug: "imagined-altadenas",
    eyebrow: "Pull this thread",
    title: "Imagined Altadenas",
    summary:
      "From Woodbury's imported landscape fantasy to Zane Grey's Western myth, Octavia Butler's speculative futures, and Martine Syms's later invocations of Altadena, this thread follows how the place has been repeatedly written, projected, and reimagined.",
    panels: [
      {
        id: "imag-intro",
        kind: "intro",
      },
      {
        id: "imag-zane",
        kind: "beat",
        eyebrow: "Zane Grey",
        title: "A Western myth, written from a Mediterranean house",
        body: "Between 1920 and 1939, Zane Grey wrote dozens of frontier novels from a Spanish revival house on East Mariposa. The American West he sold to the world was largely composed inside a manicured Altadena garden.",
        image: "/images/imagined-altadenas/zane-grey-house-altadena.jpg",
        imageAlt: "The Zane Grey house in Altadena",
        caption: "Zane Grey house — Altadena, c. 1925",
      },
      {
        id: "imag-butler-syms",
        kind: "beat",
        eyebrow: "Octavia Butler · Martine Syms",
        title: "Speculative futures, returning to the place",
        body: "Octavia Butler imagined Altadena through speculative fiction and disaster futures — the burning ground of Parable of the Sower. Martine Syms keeps returning to Altadena as a site of Black domestic life, memory, and future-making. The neighborhood is repeatedly rewritten — through literature, image, and place — not just as it was, but as it could be.",
        image: "/images/imagined-altadenas/martine-syms-solitude.webp",
        imageAlt:
          "Title page of Martine Syms's online publication 'Solitude' — the word SOLITUDE set over a photograph of Altadena foothills with rising smoke from a fire, palm trees and stucco houses in the foreground.",
        imageFit: "contain",
        caption: "Martine Syms — Solitude — Online publication — 2015.",
      },
      {
        id: "imag-outro",
        kind: "outro",
      },
    ],
  },

  "land-and-claims": {
    slug: "land-and-claims",
    eyebrow: "Pull this thread",
    title: "Land and Its Claims",
    summary:
      "From Tongva territory to Spanish rancho to American survey line to twentieth-century redlining, the ground beneath the deodars has been claimed and re-claimed.",
    panels: [
      {
        id: "land-intro",
        kind: "intro",
      },
      {
        id: "land-tongva",
        kind: "beat",
        eyebrow: "Before the deed",
        title: "Tongva ground",
        body: "Before any of the documents that organize this story existed, the San Gabriel foothills were Tongva land — inhabited, tended, named in another language. The archives we consulted begin much later, after that knowledge had already been pushed to the margins of the written record.",
      },
      {
        id: "land-rancho",
        kind: "beat",
        eyebrow: "Rancho · Survey · Subdivision",
        title: "From grant to grid to sale",
        body: "Spanish land grants became Mexican ranchos, then American surveys, then real estate parcels. Each conversion carried its own erasures. By the time Frederick Woodbury could buy 600 acres along Santa Rosa Avenue, the prior claims had been administratively dissolved.",
      },
      {
        id: "land-outro",
        kind: "outro",
      },
    ],
  },

  "the-work-of-looking": {
    slug: "the-work-of-looking",
    eyebrow: "Pull this thread",
    title: "The Work of Looking",
    summary:
      "Before any story could be written, the archive had to be entered, requested, handled, sorted, and often failed at. This thread follows the process of archival work itself: boxes, folders, labels, hands, photographs, notes, and gaps.",
    panels: [
      {
        id: "work-intro",
        kind: "intro",
      },
      {
        id: "work-boxes",
        kind: "beat",
        eyebrow: "Boxes, folders, labels",
        title: "The archive arrives as a system of containers",
        body: "Before any document could be read, it had to be located — inside a labelled box, inside a folder ordered by subject or name. The archive does not present itself as a story. It presents itself as a system of classification that someone, decades ago, decided was the right way to keep the past.",
        image: "/images/archive-process/img_6730.webp",
        imageAlt: "Stacked archive storage boxes at the Altadena Historical Society",
        caption: "Archive storage — Altadena Historical Society, 2026",
      },
      {
        id: "work-handling",
        kind: "beat",
        eyebrow: "Handling and sorting",
        title: "Reading the record with both hands",
        body: "Working in the reading room means slowing down. Pamphlets, photographs, and directories are fragile; the order they are returned to is part of the record itself. Each session ends with the same question: what was here, what was missing, and what could not yet be told.",
        image: "/images/archive-process/img_6751.webp",
        imageAlt: "Close-up of an archive folder label",
        caption: "Folder label, subject file — 2026",
      },
      {
        id: "work-outro",
        kind: "outro",
      },
    ],
  },

  "black-community-archive-silence": {
    slug: "black-community-archive-silence",
    eyebrow: "Pull this thread",
    title: "The Black Community and the Archive's Silence",
    summary:
      "Archival absence does not end in 1885. Altadena's Black community is one of the most consequential in California, and one of the least represented in the foothill archives.",
    panels: [
      {
        id: "black-intro",
        kind: "intro",
      },
      {
        id: "black-presence",
        kind: "beat",
        eyebrow: "Presence",
        title: "A Black Altadena, formed against the grain of the deeds",
        body: "Through the twentieth century, Altadena became one of the few foothill neighborhoods where Black families could buy homes. The community built itself in spite of redlining, restrictive covenants, and a real estate industry that had been designed to keep them out.",
      },
      {
        id: "black-silence",
        kind: "beat",
        eyebrow: "Silence",
        title: "The same archive, the same shape of indifference",
        body: "The institutions that did not record the Chinese laborers of 1885 also did not, for the most part, record the Black families of 1955. The archive's preferences for property over people are continuous. The silence has a long career.",
      },
      {
        id: "black-outro",
        kind: "outro",
      },
    ],
  },
};
