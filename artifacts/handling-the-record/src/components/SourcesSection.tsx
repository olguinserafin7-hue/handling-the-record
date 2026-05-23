import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const sources = [
  {
    institution: "National Archives, Washington D.C.",
    collection: "USDA Agricultural Records, 1880–1890",
    notes: "Federal seed distribution records. Consulted for documentation of the 1883 deodar cedar seeds.",
  },
  {
    institution: "Huntington Library, San Marino, CA",
    collection: "Altadena Collection; California Real Estate Ephemera",
    notes: "Booster literature, promotional maps, and local history materials. Extensive holdings on Pasadena and Altadena development.",
  },
  {
    institution: "Pasadena Public Library, California Room",
    collection: "Local History Photographs; Pasadena Star News Archives",
    notes: "Newspaper clippings, photographs, and reference materials related to Christmas Tree Lane and Altadena civic history.",
  },
  {
    institution: "Bancroft Library, UC Berkeley",
    collection: "California Land Grant Records; California Chinese Immigration Collection",
    notes: "Spanish and Mexican land grant documentation. Holdings on Chinese experience in California.",
  },
  {
    institution: "California Historical Society, San Francisco",
    collection: "Chinese in California Photograph Collection",
    notes: "Photographs of Chinese agricultural workers in California, 1870–1910.",
  },
  {
    institution: "Los Angeles County Archives",
    collection: "County Recorder: Deed and Subdivision Records",
    notes: "Property records tracing Altadena land from rancho grants through subdivision.",
  },
  {
    institution: "[Regional Archive — placeholder]",
    collection: "Sphinx Ranch Papers",
    notes: "Manuscript journals from a nearby Altadena foothill ranch. Consulted for documentation of Chinese agricultural workers in the immediate landscape. [Access and exact institution pending further research.]",
  },
  {
    institution: "National Archives / Ancestry.com",
    collection: "U.S. Federal Census Records, 1880 and 1900",
    notes: "Census records documenting residents of the Altadena district. Incomplete for Chinese residents.",
  },
];

export default function SourcesSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });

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
          fontSize: "0.65rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "hsl(0 55% 42%)",
        }}
      >
        Archive Index
      </p>

      <h2
        className="mb-10 font-normal"
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "clamp(1.5rem, 3.5vw, 2.1rem)",
          lineHeight: 1.2,
        }}
      >
        Sources / Archive Index
      </h2>

      <div className="space-y-0">
        {sources.map((source, i) => (
          <div
            key={i}
            className="py-5"
            style={{
              borderBottom: "1px solid hsl(30 10% 83%)",
            }}
          >
            <p
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "0.95rem",
                color: "hsl(30 10% 18%)",
                lineHeight: 1.4,
                marginBottom: "0.3rem",
              }}
            >
              {source.institution}
            </p>
            <p
              className="italic mb-2"
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.78rem",
                color: "hsl(30 10% 40%)",
              }}
            >
              {source.collection}
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.75rem",
                color: "hsl(30 10% 50%)",
                lineHeight: 1.6,
              }}
            >
              {source.notes}
            </p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
