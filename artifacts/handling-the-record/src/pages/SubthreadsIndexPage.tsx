import { useEffect } from "react";
import { Link } from "wouter";
import { subthreads, type Subthread } from "../data/subthreads";

const INDEX_ORDER = [
  "the-mountains",
  "what-lives-here",
  "imagined-altadenas",
  "land-and-claims",
  "water-and-mud",
  "tongva-knowledge",
  "plants-that-were-there-first",
  "imaginaries-and-utopias",
  "the-work-of-looking",
  "black-community-archive-silence",
  "fire-water-foothills",
  "poppies",
  "archive-process",
];

function orderedSubthreads(): Subthread[] {
  const bySlug = new Map(subthreads.map((s) => [s.slug, s]));
  const ordered = INDEX_ORDER.map((slug) => bySlug.get(slug)).filter(
    (s): s is Subthread => Boolean(s),
  );
  // Append any subthreads not explicitly listed in INDEX_ORDER, so nothing is hidden.
  const trailing = subthreads.filter((s) => !INDEX_ORDER.includes(s.slug));
  return [...ordered, ...trailing];
}

export default function SubthreadsIndexPage() {
  const items = orderedSubthreads();

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  return (
    <div style={{ minHeight: "100svh", background: "hsl(40 30% 94%)" }}>
      {/* Mini header */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          height: "52px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 clamp(1.2rem, 5vw, 3rem)",
          background: "rgba(245, 240, 232, 0.92)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid hsl(30 10% 82%)",
        }}
      >
        <Link href="/">
          <span
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "0.88rem",
              fontStyle: "italic",
              color: "hsl(30 10% 22%)",
              cursor: "pointer",
            }}
          >
            Handling the Record
          </span>
        </Link>
        <Link href="/">
          <span className="eyebrow" style={{ color: "#9d3b32", cursor: "pointer" }}>
            ← Main Thread
          </span>
        </Link>
      </div>

      {/* Page header */}
      <div
        style={{
          maxWidth: "880px",
          margin: "0 auto",
          padding:
            "clamp(3rem, 6vw, 5rem) clamp(1.5rem, 5vw, 3rem) clamp(2rem, 4vw, 3rem)",
          borderBottom: "1px solid hsl(30 10% 82%)",
        }}
      >
        <p
          className="eyebrow"
          style={{ color: "#9d3b32", marginBottom: "1.2rem" }}
        >
          Handling the Record — Subthreads
        </p>
        <h1
          className="chapter-title"
          style={{ color: "hsl(30 10% 12%)", marginBottom: "1.5rem" }}
        >
          The Subthreads
        </h1>
        <p
          className="body-copy"
          style={{ color: "hsl(30 10% 35%)", maxWidth: "560px" }}
        >
          The main thread carries the central argument. These subthreads pull
          deeper — land, water, fire, indigenous knowledge, imagination,
          silence, and the work of looking itself. Each can be read on its own.
        </p>
      </div>

      {/* Subthread list */}
      <div
        style={{
          maxWidth: "880px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 5vw, 3rem)",
        }}
      >
        {items.map((subthread, i) => {
          const isInPrep = subthread.status === "in-preparation";

          const rowInner = (
            <div
              style={{
                display: "flex",
                gap: "clamp(1.5rem, 4vw, 3rem)",
                borderBottom: "1px solid hsl(30 10% 82%)",
                padding: "clamp(2rem, 4svh, 3rem) 0",
                cursor: isInPrep ? "default" : "pointer",
                alignItems: "flex-start",
                opacity: isInPrep ? 0.62 : 1,
              }}
            >
              {/* Thumbnail */}
              {subthread.portalImage ? (
                <div
                  style={{
                    flexShrink: 0,
                    width: "clamp(80px, 14vw, 140px)",
                    aspectRatio: "3/4",
                    backgroundImage: `url('${subthread.portalImage}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    filter: "grayscale(15%)",
                  }}
                />
              ) : (
                <div
                  style={{
                    flexShrink: 0,
                    width: "clamp(80px, 14vw, 140px)",
                    aspectRatio: "3/4",
                    background:
                      "repeating-linear-gradient(45deg, hsl(40 25% 88%), hsl(40 25% 88%) 4px, hsl(40 30% 92%) 4px, hsl(40 30% 92%) 8px)",
                    border: "1px solid hsl(30 10% 82%)",
                  }}
                />
              )}

              {/* Text */}
              <div style={{ flex: 1 }}>
                {subthread.category && (
                  <p
                    className="eyebrow"
                    style={{ color: "#9d3b32", marginBottom: "0.5rem" }}
                  >
                    {subthread.category}
                  </p>
                )}
                <h2
                  className="chapter-title"
                  style={{
                    color: "hsl(30 10% 12%)",
                    marginBottom: "0.75rem",
                    fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                    lineHeight: 1.05,
                  }}
                >
                  {subthread.title}
                </h2>
                {subthread.subtitle && (
                  <p
                    style={{
                      fontFamily: "var(--font-serif-body)",
                      fontSize: "clamp(1rem, 1.25vw, 1.2rem)",
                      fontStyle: "italic",
                      color: "hsl(30 10% 42%)",
                      lineHeight: 1.5,
                      marginBottom: "0.75rem",
                    }}
                  >
                    {subthread.subtitle}
                  </p>
                )}
                <p
                  className="body-copy"
                  style={{ color: "hsl(30 10% 35%)", maxWidth: "480px" }}
                >
                  {subthread.summary}
                </p>
                <p
                  className="eyebrow"
                  style={{
                    color: isInPrep ? "hsl(30 10% 60%)" : "hsl(30 10% 40%)",
                    marginTop: "1.4rem",
                    fontStyle: isInPrep ? "italic" : "normal",
                  }}
                >
                  {isInPrep ? "In preparation" : "Read thread →"}
                </p>
              </div>

              {/* Index number */}
              <p
                style={{
                  flexShrink: 0,
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "clamp(2rem, 4vw, 3.5rem)",
                  fontWeight: 300,
                  color: "hsl(30 10% 85%)",
                  lineHeight: 1,
                  alignSelf: "flex-end",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </p>
            </div>
          );

          if (isInPrep) {
            return <div key={subthread.id}>{rowInner}</div>;
          }

          return (
            <Link key={subthread.id} href={`/subthreads/${subthread.slug}`}>
              {rowInner}
            </Link>
          );
        })}
      </div>

      <div style={{ height: "clamp(3rem, 6svh, 5rem)" }} />
    </div>
  );
}
