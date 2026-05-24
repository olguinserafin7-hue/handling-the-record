import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { StoryScene, ArchiveStatus } from "../data/scrollyScenes";

const ARCHIVE_BADGE: Record<ArchiveStatus, { label: string; color: string }> = {
  ghost:        { label: "[Ghost]",         color: "hsl(0 40% 55%)" },
  confirmed:    { label: "[Confirmed]",     color: "hsl(140 32% 42%)" },
  partial:      { label: "[Partial Trace]", color: "hsl(35 55% 45%)" },
  "field-note": { label: "[Field Note]",   color: "hsl(210 28% 55%)" },
};

function ImageCaption({ scene }: { scene: StoryScene }) {
  if (!scene.imageAuthor && !scene.imageDate && !scene.imageInstitution && !scene.imageCollection) return null;
  return (
    <div
      style={{
        position: "absolute",
        bottom: "1.6rem",
        right: "2rem",
        zIndex: 3,
        textAlign: "right",
        pointerEvents: "none",
      }}
    >
      <p
        style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "0.56rem",
          color: "rgba(216, 209, 196, 0.42)",
          lineHeight: 1.6,
          letterSpacing: "0.03em",
        }}
      >
        {scene.imageAuthor && <span>{scene.imageAuthor} — </span>}
        {scene.imageAlt && <span style={{ fontStyle: "italic" }}>{scene.imageAlt}</span>}
        {scene.imageDate && <span> — {scene.imageDate}</span>}
        {scene.imageCollection && <span> — {scene.imageCollection}</span>}
        {scene.imageInstitution && (
          <>
            <br />
            <span>{scene.imageInstitution}</span>
          </>
        )}
      </p>
    </div>
  );
}

export default function ScrollyScene({ scene }: { scene: StoryScene }) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const snapStyle: React.CSSProperties = {
    height: "100svh",
    scrollSnapAlign: "start",
    scrollSnapStop: "always",
    position: "relative",
    overflow: "hidden",
  };

  // ── DARK THEME ───────────────────────────────────────────────────────────
  if (scene.theme === "dark") {
    const overlayOpacity = scene.overlayOpacity ?? 0.55;
    const isQuote = scene.type === "quote";
    const isTitleCard = scene.type === "title-card";
    const isCenter = scene.alignment === "center";
    const isRight = scene.alignment === "right";

    return (
      <section ref={ref} id={scene.id} style={snapStyle}>
        {/* Background */}
        {scene.image ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url('${scene.image}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              zIndex: 0,
            }}
          />
        ) : (
          <div style={{ position: "absolute", inset: 0, background: "hsl(30 8% 10%)", zIndex: 0 }} />
        )}

        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(
              to bottom,
              rgba(10,8,5,${(overlayOpacity * 0.45).toFixed(2)}) 0%,
              rgba(10,8,5,${(overlayOpacity * 0.75).toFixed(2)}) 55%,
              rgba(10,8,5,${overlayOpacity.toFixed(2)}) 100%
            )`,
            zIndex: 1,
          }}
        />

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            justifyContent: isQuote || isCenter ? "center" : "flex-end",
            alignItems: isCenter ? "center" : isRight ? "flex-end" : "flex-start",
            padding: isCenter
              ? "4rem 2rem"
              : isRight
              ? "4rem 5vw 5rem"
              : "4rem 5vw 5rem",
            textAlign: scene.alignment,
          }}
        >
          <div
            style={{
              maxWidth: isCenter ? "720px" : "600px",
              width: "100%",
            }}
          >
            {/* Label */}
            {scene.label && !isQuote && (
              <p
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.6rem",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "rgba(216, 209, 196, 0.6)",
                  marginBottom: "1.4rem",
                }}
              >
                {scene.label}
              </p>
            )}

            {/* Archive status badge */}
            {scene.archiveStatus && (
              <p
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.62rem",
                  letterSpacing: "0.1em",
                  color: ARCHIVE_BADGE[scene.archiveStatus].color,
                  marginBottom: "0.75rem",
                  fontStyle: "italic",
                }}
              >
                {ARCHIVE_BADGE[scene.archiveStatus].label}
              </p>
            )}

            {/* Headline */}
            {scene.headline && (
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
                  fontSize: isQuote
                    ? "clamp(2.6rem, 7vw, 7rem)"
                    : isTitleCard
                    ? "clamp(2.2rem, 5.5vw, 5.5rem)"
                    : "clamp(1.75rem, 3.8vw, 3.8rem)",
                  fontWeight: 300,
                  lineHeight: isQuote ? 0.92 : 1.08,
                  letterSpacing: isQuote ? "-0.025em" : "-0.015em",
                  color: "#f2ede4",
                  marginBottom: scene.body || scene.archiveNote ? "1.5rem" : 0,
                  whiteSpace: "pre-line",
                }}
              >
                {scene.headline}
              </h2>
            )}

            {/* Body */}
            {scene.body && (
              <p
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "clamp(1rem, 1.6vw, 1.2rem)",
                  lineHeight: 1.72,
                  color: "#b8b0a0",
                  maxWidth: "520px",
                  whiteSpace: "pre-line",
                }}
              >
                {scene.body}
              </p>
            )}

            {/* Archive note */}
            {scene.archiveNote && (
              <p
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.7rem",
                  color: "rgba(184, 176, 160, 0.6)",
                  lineHeight: 1.65,
                  marginTop: "1.4rem",
                  fontStyle: "italic",
                  maxWidth: "460px",
                  borderLeft: "1px solid rgba(200, 192, 176, 0.25)",
                  paddingLeft: "0.85rem",
                }}
              >
                {scene.archiveNote}
              </p>
            )}
          </div>
        </motion.div>

        <ImageCaption scene={scene} />
      </section>
    );
  }

  // ── LIGHT THEME ──────────────────────────────────────────────────────────
  const isQuote = scene.type === "quote";
  const isTitleCard = scene.type === "title-card";
  const isResearcher = scene.type === "researcher";
  const isCenter = scene.alignment === "center";

  return (
    <section
      ref={ref}
      id={scene.id}
      style={{
        ...snapStyle,
        background: "hsl(40 30% 94%)",
        display: "flex",
        alignItems: "center",
        justifyContent: isCenter ? "center" : "flex-start",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
        style={{
          maxWidth: "680px",
          width: "100%",
          padding: "0 clamp(1.5rem, 5vw, 4rem)",
          marginLeft: isCenter ? "auto" : "max(2rem, calc((100vw - 680px) / 2))",
          marginRight: isCenter ? "auto" : undefined,
          textAlign: scene.alignment,
        }}
      >
        {/* Label */}
        {scene.label && !isQuote && !isResearcher && (
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "hsl(0 55% 42%)",
              marginBottom: "1.5rem",
            }}
          >
            {scene.label}
          </p>
        )}

        {/* Archive status badge */}
        {scene.archiveStatus && (
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.62rem",
              letterSpacing: "0.1em",
              color: ARCHIVE_BADGE[scene.archiveStatus].color,
              marginBottom: "0.75rem",
              fontStyle: "italic",
            }}
          >
            {ARCHIVE_BADGE[scene.archiveStatus].label}
          </p>
        )}

        {/* Headline */}
        {scene.headline && !isResearcher && (
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
              fontSize: isQuote
                ? "clamp(2.4rem, 6vw, 6.5rem)"
                : isTitleCard
                ? "clamp(2rem, 5.5vw, 5.2rem)"
                : "clamp(1.6rem, 3.5vw, 3.4rem)",
              fontWeight: 300,
              lineHeight: isQuote ? 0.92 : 1.1,
              letterSpacing: "-0.022em",
              color: "hsl(30 10% 12%)",
              marginBottom: scene.body || scene.archiveNote ? "1.6rem" : 0,
              whiteSpace: "pre-line",
            }}
          >
            {scene.headline}
          </h2>
        )}

        {/* Body — skip for researcher type (rendered below) */}
        {scene.body && !isResearcher && (
          <p
            style={{
              fontFamily:
                isTitleCard
                  ? "'IBM Plex Sans', sans-serif"
                  : "'Playfair Display', Georgia, serif",
              fontSize: isTitleCard ? "0.88rem" : "clamp(1.05rem, 1.8vw, 1.3rem)",
              lineHeight: isTitleCard ? 1.6 : 1.85,
              color: isTitleCard ? "hsl(30 10% 48%)" : "hsl(30 10% 20%)",
              maxWidth: isCenter ? "540px" : "620px",
              margin: isCenter ? "0 auto" : undefined,
              whiteSpace: "pre-line",
            }}
          >
            {scene.body}
          </p>
        )}

        {/* Archive note */}
        {scene.archiveNote && (
          <div
            style={{
              marginTop: "1.6rem",
              borderLeft: "2px solid hsl(0 55% 42%)",
              paddingLeft: "1rem",
            }}
          >
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.73rem",
                color: "hsl(30 10% 45%)",
                lineHeight: 1.65,
                fontStyle: "italic",
              }}
            >
              {scene.archiveNote}
            </p>
          </div>
        )}

        {/* Researcher note */}
        {isResearcher && scene.researcherName && (
          <>
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.6rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "hsl(0 55% 42%)",
                marginBottom: "1rem",
              }}
            >
              {scene.researcherName}'s note
            </p>
            <div
              style={{
                background: "hsl(40 20% 89%)",
                borderLeft: "1px solid hsl(30 10% 72%)",
                padding: "1.4rem 1.8rem",
              }}
            >
              {scene.body?.split("\n\n").map((para, i) => (
                <p
                  key={i}
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "clamp(0.9rem, 1.4vw, 1.05rem)",
                    color: "hsl(30 10% 28%)",
                    lineHeight: 1.82,
                    fontStyle: "italic",
                    marginTop: i > 0 ? "1rem" : 0,
                  }}
                >
                  {para}
                </p>
              ))}
            </div>
          </>
        )}
      </motion.div>

      {/* Thin rule at bottom — editorial separator */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: "hsl(30 10% 82%)",
        }}
      />
    </section>
  );
}
