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
      <hr
        className="border-0 mb-8"
        style={{ borderTop: "1px solid hsl(30 10% 80%)" }}
      />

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

      {/* Body paragraphs */}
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
        <div
          className="mt-8 pl-4 py-1"
          style={{
            borderLeft: "2px solid hsl(0 55% 42%)",
          }}
        >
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

      {/* Image placeholder */}
      {chapter.imagePath && (
        <ImagePlaceholder imagePath={chapter.imagePath} />
      )}
    </motion.section>
  );
}
