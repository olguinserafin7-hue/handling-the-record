import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const sourceGroups = [
  {
    label: "Local",
    sources: [
      "Altadena Historical Society",
      "Altadena Poetry Review",
      "Altadena Seed Library",
      "Eaton Canyon Nature Center",
      "Octavia's Bookshelf",
    ],
  },
  {
    label: "Regional",
    sources: [
      "Academy Museum — Margaret Herrick Library Digital Collections",
      "Autry Museum of the American West's Collections Online",
      "California Department of Forestry and Fire Protection — Historical Fire Perimeters",
      "California Historical Society Collection at Stanford University",
      "California Native Plant Society",
      "California State Library Digital Collections",
      "California Wildfire History Map",
      "Calisphere — The University of California",
      "Claremont Colleges Digital Libraries",
      "Gabrielino/Tongva Nation",
      "Getty Research Institute Digital Collections",
      "Huntington Library",
      "Huntington Digital Library",
      "LA Times",
      "Los Angeles County Museum of Natural History Digital Collections",
      "Los Angeles Public Library Digital Collections (TESSA)",
      "Loyola Marymount University Digital Collections",
      "Pasadena Digital History Collaboration",
      "Pasadena Public Library — California Room",
      "PBS SoCal",
      "San Gabriel and Lower Los Angeles Rivers and Mountains Conservancy",
      "University of Southern California Digital Library",
      "UCLA Library Digital Collections",
      "University of California, Berkeley Digital Collections",
    ],
  },
  {
    label: "National and International",
    sources: [
      "Brigham Young University Library",
      "Cornell Lab of Ornithology, University of Cornell",
      "Digital Public Library of America",
      "Library of Congress Digital Collections",
      "Mapping Inequality / University of Richmond",
      "National Forest Service Library Digital Collections",
      "National Park Service Digital Assets",
      "Project Gutenberg",
      "United States Department of Agriculture — Natural Resources Conservation Service Plants Database",
      "Smithsonian Libraries Digital Collections",
    ],
  },
];

export default function SourcesSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });
  const [open, setOpen] = useState<string | null>(null);

  return (
    <motion.section
      ref={ref}
      id="sources"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
      className="max-w-[680px] mx-auto w-full px-6 md:px-0 pt-20 pb-12"
    >
      <hr className="border-0 mb-8" style={{ borderTop: "1px solid hsl(30 10% 80%)" }} />

      <p
        className="mb-4"
        style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "0.72rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "hsl(0 55% 42%)",
        }}
      >
        Archive Index
      </p>

      <h2
        className="mb-4 font-normal"
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(1.5rem, 3.5vw, 2.1rem)",
          lineHeight: 1.2,
        }}
      >
        Where We Searched
      </h2>

      <p
        className="mb-10"
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "1.0625rem",
          lineHeight: 1.85,
          color: "hsl(30 10% 25%)",
        }}
      >
        Our archive is incomplete, unfinished, and biased — we are not historians or professionals. What we found in local archives and digital collections was exciting precisely because it was open-ended. Archive research is not a discipline reserved for specialists.
      </p>

      <div className="space-y-0">
        {sourceGroups.map((group) => (
          <div key={group.label}>
            <button
              data-testid={`sources-group-${group.label.toLowerCase()}`}
              onClick={() => setOpen(open === group.label ? null : group.label)}
              className="w-full flex items-center justify-between py-4 text-left transition-colors hover:text-foreground"
              style={{ borderTop: "1px solid hsl(30 10% 82%)" }}
            >
              <span
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.72rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "hsl(30 10% 38%)",
                }}
              >
                {group.label}
              </span>
              <span
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.72rem",
                  color: "hsl(30 10% 55%)",
                }}
              >
                {open === group.label ? "−" : `${group.sources.length} collections`}
              </span>
            </button>

            {open === group.label && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="pb-6"
              >
                {group.sources.map((src, i) => (
                  <p
                    key={i}
                    className="py-1.5"
                    style={{
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      fontSize: "0.8rem",
                      color: "hsl(30 10% 35%)",
                      lineHeight: 1.5,
                      borderBottom: "1px solid hsl(30 10% 90%)",
                    }}
                  >
                    {src}
                  </p>
                ))}
              </motion.div>
            )}
          </div>
        ))}
        <div style={{ borderTop: "1px solid hsl(30 10% 82%)" }} />
      </div>
    </motion.section>
  );
}
