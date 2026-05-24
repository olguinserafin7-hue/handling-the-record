import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { Chapter } from "../data/chapters";
import ImagePlaceholder from "./ImagePlaceholder";

interface ChapterSectionProps {
  chapter: Chapter;
}

export default function ChapterSection({ chapter }: ChapterSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <motion.section
      ref={ref}
      id={chapter.id}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
      className="max-w-[680px] mx-auto w-full px-6 md:px-0 pt-20 pb-10"
    >
      {/* Rule */}
      <hr className="border-0 mb-8" style={{ borderTop: "1px solid hsl(30 10% 80%)" }} />

      {/* Chapter number + label */}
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
        {chapter.number} — {chapter.label}
      </p>

      {/* Title */}
      <h2
        className="mb-8 font-normal"
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "clamp(1.7rem, 4vw, 2.4rem)",
          lineHeight: 1.2,
          color: "hsl(30 10% 15%)",
        }}
      >
        {chapter.title}
      </h2>

      {/* Body */}
      <div className="space-y-6">
        {chapter.body.map((para, i) => (
          <p
            key={i}
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "1.0625rem",
              lineHeight: 1.88,
              color: "hsl(30 10% 18%)",
            }}
          >
            {para}
          </p>
        ))}
      </div>

      {/* Archive note */}
      {chapter.archiveNote && (
        <div className="mt-8 pl-4 py-1" style={{ borderLeft: "2px solid hsl(0 55% 42%)" }}>
          <p
            className="italic"
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.78rem",
              color: "hsl(30 10% 48%)",
              lineHeight: 1.65,
              letterSpacing: "0.01em",
            }}
          >
            {chapter.archiveNote}
          </p>
        </div>
      )}

      {/* Researcher note */}
      {chapter.researcherNote && (
        <div
          className="mt-6 px-5 py-4"
          style={{
            background: "hsl(40 20% 91%)",
            borderLeft: "1px solid hsl(30 10% 75%)",
          }}
        >
          <p
            className="mb-2"
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "hsl(0 55% 42%)",
            }}
          >
            {chapter.researcherName
              ? `${chapter.researcherName}'s note`
              : "Researcher note"}
          </p>
          {chapter.researcherNote.split("\n\n").map((para, i) => (
            <p
              key={i}
              className={`italic ${i > 0 ? "mt-4" : ""}`}
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "0.88rem",
                color: "hsl(30 10% 30%)",
                lineHeight: 1.8,
              }}
            >
              {para}
            </p>
          ))}
        </div>
      )}

      {/* Image placeholder */}
      {chapter.imagePath && (
        <ImagePlaceholder imagePath={chapter.imagePath} />
      )}

      {/* Archive items */}
      {chapter.archives.length > 0 && (
        <div className="mt-10">
          <p
            className="mb-3"
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "hsl(30 10% 52%)",
            }}
          >
            Archives
          </p>
          <div className="space-y-0">
            {chapter.archives.map((item, i) => (
              <div
                key={i}
                className="py-2.5"
                style={{ borderTop: "1px solid hsl(30 10% 85%)" }}
              >
                <p
                  style={{
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    fontSize: "0.75rem",
                    color: "hsl(30 10% 28%)",
                    lineHeight: 1.5,
                  }}
                >
                  {item.authorOrPhotographer && (
                    <span style={{ color: "hsl(30 10% 45%)" }}>{item.authorOrPhotographer} — </span>
                  )}
                  <span style={{ fontStyle: "italic" }}>{item.title}</span>
                  {item.date && (
                    <span style={{ color: "hsl(30 10% 52%)" }}> — {item.date}</span>
                  )}
                  {item.collection && (
                    <span style={{ color: "hsl(30 10% 52%)" }}> — {item.collection}</span>
                  )}
                  {item.institution && (
                    <span style={{ color: "hsl(30 10% 45%)" }}> — {item.institution}</span>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.section>
  );
}
