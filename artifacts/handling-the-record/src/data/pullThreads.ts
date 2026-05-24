export interface PullThreadPanel {
  id: string;
  kind: "intro" | "beat" | "outro";
  eyebrow?: string;
  title?: string;
  body?: string;
  caption?: string;
  image?: string;
  imageAlt?: string;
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
        body: "Octavia Butler imagined Altadena as the burning ground of Parable of the Sower. Martine Syms kept returning to it as a site of Black domestic life. The neighborhood keeps being rewritten — not just as it was, but as it could be.",
        image: "/images/imagined-altadenas/martine-syms-zane-grey-quote.png",
        imageAlt: "Martine Syms, referencing Zane Grey, on Altadena",
        caption: "Martine Syms",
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
