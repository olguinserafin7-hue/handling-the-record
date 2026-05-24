import { Link } from "wouter";
import { essays } from "../data/essays";

export default function EssaysIndexPage() {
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
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "0.88rem",
              fontStyle: "italic",
              color: "hsl(30 10% 22%)",
              textDecoration: "none",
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
              color: "hsl(0 55% 42%)",
              textDecoration: "none",
              cursor: "pointer",
            }}
          >
            ← Main Story
          </span>
        </Link>
      </div>

      {/* Page header */}
      <div
        style={{
          maxWidth: "880px",
          margin: "0 auto",
          padding: "clamp(3rem, 6vw, 5rem) clamp(1.5rem, 5vw, 3rem) clamp(2rem, 4vw, 3rem)",
          borderBottom: "1px solid hsl(30 10% 82%)",
        }}
      >
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.62rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "hsl(0 55% 42%)",
            marginBottom: "1.2rem",
          }}
        >
          Handling the Record — Essays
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
          Pull the Threads
        </h1>
        <p
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(1rem, 1.6vw, 1.2rem)",
            lineHeight: 1.8,
            color: "hsl(30 10% 35%)",
            maxWidth: "560px",
          }}
        >
          The main story carries the central argument. These essays pull deeper threads — land, imagination, silence, fire, labor, and what it feels like to search an archive.
        </p>
      </div>

      {/* Essay list */}
      <div
        style={{
          maxWidth: "880px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 5vw, 3rem)",
        }}
      >
        {essays.map((essay, i) => (
          <Link key={essay.id} href={`/essays/${essay.slug}`}>
            <div
              style={{
                display: "flex",
                gap: "clamp(1.5rem, 4vw, 3rem)",
                borderBottom: "1px solid hsl(30 10% 82%)",
                padding: "clamp(2rem, 4svh, 3rem) 0",
                cursor: "pointer",
                alignItems: "flex-start",
              }}
            >
              {/* Thumbnail */}
              {essay.openingImage && (
                <div
                  style={{
                    flexShrink: 0,
                    width: "clamp(80px, 14vw, 140px)",
                    aspectRatio: "3/4",
                    backgroundImage: `url('${essay.openingImage}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    filter: "grayscale(15%)",
                  }}
                />
              )}

              {/* Text */}
              <div style={{ flex: 1 }}>
                <p
                  style={{
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    fontSize: "0.58rem",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "hsl(0 55% 42%)",
                    marginBottom: "0.5rem",
                  }}
                >
                  {essay.threadLabel}
                </p>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
                    fontSize: "clamp(1.5rem, 3.5vw, 2.8rem)",
                    fontWeight: 300,
                    lineHeight: 1.1,
                    letterSpacing: "-0.015em",
                    color: "hsl(30 10% 12%)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {essay.title}
                </h2>
                {essay.subtitle && (
                  <p
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: "0.92rem",
                      fontStyle: "italic",
                      color: "hsl(30 10% 42%)",
                      lineHeight: 1.55,
                      marginBottom: "0.75rem",
                    }}
                  >
                    {essay.subtitle}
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
                  {essay.summary}
                </p>
                <p
                  style={{
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    fontSize: "0.6rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "hsl(30 10% 55%)",
                    marginTop: "1.2rem",
                  }}
                >
                  Read essay →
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
          </Link>
        ))}
      </div>

      {/* Footer space */}
      <div style={{ height: "clamp(3rem, 6svh, 5rem)" }} />
    </div>
  );
}
