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
  "tongva-map-1962",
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
          <span
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.65rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#9d3b32",
              cursor: "pointer",
            }}
          >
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
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.62rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#9d3b32",
            marginBottom: "1.2rem",
          }}
        >
          Handling the Record — Subthreads
        </p>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            fontWeight: 300,
            lineHeight: 1.0,
            letterSpacing: "-0.025em",
            color: "hsl(30 10% 12%)",
            marginBottom: "1.5rem",
          }}
        >
          The Subthreads
        </h1>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(1rem, 1.6vw, 1.2rem)",
            lineHeight: 1.8,
            color: "hsl(30 10% 35%)",
            maxWidth: "560px",
          }}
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
                    style={{
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      fontSize: "0.58rem",
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: "#9d3b32",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {subthread.category}
                  </p>
                )}
                <h2
                  style={{
                    fontFamily:
                      "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
                    fontSize: "clamp(1.5rem, 3.5vw, 2.8rem)",
                    fontWeight: 300,
                    lineHeight: 1.1,
                    letterSpacing: "-0.015em",
                    color: "hsl(30 10% 12%)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {subthread.title}
                </h2>
                {subthread.subtitle && (
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: "0.92rem",
                      fontStyle: "italic",
                      color: "hsl(30 10% 42%)",
                      lineHeight: 1.55,
                      marginBottom: "0.75rem",
                    }}
                  >
                    {subthread.subtitle}
                  </p>
                )}
                <p
                  style={{
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    fontSize: "0.78rem",
                    color: "hsl(30 10% 40%)",
                    lineHeight: 1.6,
                    maxWidth: "480px",
                  }}
                >
                  {subthread.summary}
                </p>
                <p
                  style={{
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    fontSize: "0.6rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: isInPrep ? "hsl(30 10% 60%)" : "hsl(30 10% 40%)",
                    marginTop: "1.2rem",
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
