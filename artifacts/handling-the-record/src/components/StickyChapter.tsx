import type { Chapter, TextBeat, ArchiveStatus } from "../data/chapters";

const ARCHIVE_BADGE: Record<ArchiveStatus, { label: string; color: string }> = {
  ghost:        { label: "[Ghost]",         color: "hsl(0 40% 60%)" },
  confirmed:    { label: "[Confirmed]",     color: "hsl(140 32% 52%)" },
  partial:      { label: "[Partial Trace]", color: "hsl(35 55% 55%)" },
  "field-note": { label: "[Field Note]",   color: "hsl(210 28% 62%)" },
};

function DarkBeat({ beat }: { beat: TextBeat }) {
  const wrapStyle: React.CSSProperties = {
    minHeight: "70vh",
    display: "flex",
    alignItems: "center",
    padding: "0 clamp(1.5rem, 6vw, 5rem)",
  };

  if (beat.type === "quote") {
    return (
      <div
        style={{
          ...wrapStyle,
          justifyContent: beat.align === "center" ? "center" : "flex-start",
        }}
      >
        <div style={{ maxWidth: "640px" }}>
          {beat.label && (
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.58rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "hsl(0 55% 55%)",
                marginBottom: "1.2rem",
              }}
            >
              {beat.label}
            </p>
          )}
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
              fontSize: "clamp(2rem, 5.5vw, 4.8rem)",
              fontWeight: 300,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "#f2ede4",
              whiteSpace: "pre-line",
              textAlign: beat.align === "center" ? "center" : "left",
            }}
          >
            {beat.headline}
          </h2>
        </div>
      </div>
    );
  }

  if (beat.type === "archive") {
    return (
      <div style={wrapStyle}>
        <div
          style={{
            maxWidth: "520px",
            borderLeft: "2px solid hsl(0 55% 42%)",
            paddingLeft: "1.4rem",
          }}
        >
          {beat.archiveStatus && (
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.58rem",
                color: ARCHIVE_BADGE[beat.archiveStatus].color,
                fontStyle: "italic",
                letterSpacing: "0.05em",
                marginBottom: "0.6rem",
              }}
            >
              {ARCHIVE_BADGE[beat.archiveStatus].label}
            </p>
          )}
          <p
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(0.88rem, 1.4vw, 1.05rem)",
              color: "rgba(210, 200, 185, 0.72)",
              lineHeight: 1.78,
              fontStyle: "italic",
            }}
          >
            {beat.archiveNote}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={wrapStyle}>
      <div style={{ maxWidth: "520px" }}>
        {beat.label && (
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.58rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "hsl(0 55% 55%)",
              marginBottom: "1rem",
            }}
          >
            {beat.label}
          </p>
        )}
        {beat.headline && (
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
              fontSize: "clamp(1.6rem, 3.5vw, 3rem)",
              fontWeight: 300,
              lineHeight: 1.12,
              letterSpacing: "-0.015em",
              color: "#f2ede4",
              marginBottom: "1.2rem",
            }}
          >
            {beat.headline}
          </h2>
        )}
        {beat.body && (
          <div>
            {beat.body.split("\n").map((line, i) =>
              line === "" ? (
                <div key={i} style={{ height: "0.8rem" }} />
              ) : (
                <p
                  key={i}
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "clamp(1rem, 1.6vw, 1.2rem)",
                    color: "rgba(220, 210, 196, 0.78)",
                    lineHeight: 1.82,
                  }}
                >
                  {line}
                </p>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface StickyChapterProps {
  chapter: Chapter;
}

export default function StickyChapter({ chapter }: StickyChapterProps) {
  return (
    <section
      id={chapter.id}
      style={{ position: "relative" }}
    >
      {/* ── Sticky background ── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        {chapter.image && (
          <img
            src={chapter.image}
            alt={chapter.imageAlt ?? ""}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "grayscale(8%)",
            }}
          />
        )}
        {/* Dark overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `rgba(8,6,4,${chapter.overlayOpacity ?? 0.55})`,
          }}
        />
        {/* Chapter label — top left */}
        {chapter.chapterLabel && (
          <p
            style={{
              position: "absolute",
              top: "5.5rem",
              left: "clamp(1.5rem, 6vw, 5rem)",
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.55rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(216, 209, 196, 0.32)",
              zIndex: 1,
            }}
          >
            {chapter.chapterLabel}
          </p>
        )}
        {/* Image credit — bottom right */}
        {chapter.imageCredit && (
          <p
            style={{
              position: "absolute",
              bottom: "1rem",
              right: "1.2rem",
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.5rem",
              color: "rgba(216, 209, 196, 0.25)",
              textAlign: "right",
              zIndex: 1,
              maxWidth: "360px",
            }}
          >
            {chapter.imageCredit}
          </p>
        )}
      </div>

      {/* ── Scrolling text column (overlaps sticky background) ── */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          marginTop: "-100vh",
        }}
      >
        {/* Initial spacer — first beat appears as user starts scrolling */}
        <div style={{ height: "100vh" }} />

        {chapter.beats.map((beat) => (
          <DarkBeat key={beat.id} beat={beat} />
        ))}

        {/* Exit spacer — image visible briefly at end of chapter */}
        <div style={{ height: "40vh" }} />
      </div>
    </section>
  );
}
