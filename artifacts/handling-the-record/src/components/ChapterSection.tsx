import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { Chapter, ChapterImage } from "../data/chapters";

interface ChapterSectionProps {
  chapter: Chapter;
}

function ArchiveCaption({ img }: { img: ChapterImage }) {
  return (
    <figcaption className="mt-2 pb-1" style={{ borderBottom: "1px solid hsl(30 10% 88%)" }}>
      {img.caption && (
        <p
          className="mb-0.5 italic"
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.72rem",
            color: "hsl(30 10% 38%)",
            lineHeight: 1.55,
          }}
        >
          {img.caption}
        </p>
      )}
      <p
        style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "0.65rem",
          color: "hsl(30 10% 54%)",
          lineHeight: 1.5,
          letterSpacing: "0.005em",
        }}
      >
        {img.authorOrPhotographer && <span>{img.authorOrPhotographer} — </span>}
        <span className="italic">{img.title}</span>
        {img.date && <span> — {img.date}</span>}
        {img.collection && <span> — {img.collection}</span>}
        {img.institution && <span> — {img.institution}</span>}
      </p>
    </figcaption>
  );
}

function ImageGallery({ images }: { images: ChapterImage[] }) {
  if (images.length === 0) return null;

  if (images.length === 1) {
    const img = images[0];
    return (
      <figure className="mt-10">
        <img
          src={img.path}
          alt={img.title}
          className="w-full block"
          style={{
            maxHeight: img.orientation === "portrait" ? "520px" : "none",
            objectFit: "cover",
            objectPosition: "center",
            filter: "grayscale(8%)",
          }}
        />
        <ArchiveCaption img={img} />
      </figure>
    );
  }

  // 2-col grid for portrait/mixed, stacked pairs for landscape
  const hasPortraits = images.some((i) => i.orientation === "portrait");

  if (hasPortraits) {
    // Pair portraits in 2-col grid, landscapes span full row
    const rows: ChapterImage[][] = [];
    let i = 0;
    while (i < images.length) {
      const curr = images[i];
      const next = images[i + 1];
      if (curr.orientation === "portrait" && next && next.orientation === "portrait") {
        rows.push([curr, next]);
        i += 2;
      } else {
        rows.push([curr]);
        i += 1;
      }
    }
    return (
      <div className="mt-10 space-y-6">
        {rows.map((row, ri) =>
          row.length === 2 ? (
            <div key={ri} className="grid grid-cols-2 gap-3">
              {row.map((img, ii) => (
                <figure key={ii}>
                  <img
                    src={img.path}
                    alt={img.title}
                    className="w-full block"
                    style={{
                      height: "320px",
                      objectFit: "cover",
                      objectPosition: "center top",
                      filter: "grayscale(8%)",
                    }}
                  />
                  <ArchiveCaption img={img} />
                </figure>
              ))}
            </div>
          ) : (
            <figure key={ri}>
              <img
                src={row[0].path}
                alt={row[0].title}
                className="w-full block"
                style={{
                  maxHeight: "460px",
                  objectFit: "cover",
                  objectPosition: "center",
                  filter: "grayscale(8%)",
                }}
              />
              <ArchiveCaption img={row[0]} />
            </figure>
          )
        )}
      </div>
    );
  }

  // All landscape — stack full-width
  return (
    <div className="mt-10 space-y-6">
      {images.map((img, i) => (
        <figure key={i}>
          <img
            src={img.path}
            alt={img.title}
            className="w-full block"
            style={{
              maxHeight: "520px",
              objectFit: "cover",
              objectPosition: "center",
              filter: "grayscale(8%)",
            }}
          />
          <ArchiveCaption img={img} />
        </figure>
      ))}
    </div>
  );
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
            {chapter.researcherName ? `${chapter.researcherName}'s note` : "Researcher note"}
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

      {/* Real image gallery */}
      <ImageGallery images={chapter.images} />

      {/* Archive citation list */}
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
                  {item.date && <span style={{ color: "hsl(30 10% 52%)" }}> — {item.date}</span>}
                  {item.collection && <span style={{ color: "hsl(30 10% 52%)" }}> — {item.collection}</span>}
                  {item.institution && <span style={{ color: "hsl(30 10% 45%)" }}> — {item.institution}</span>}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.section>
  );
}
