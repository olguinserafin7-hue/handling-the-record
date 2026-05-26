export default function HowToReadNote() {
  const serifBody: React.CSSProperties = {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: "clamp(1.12rem, 1.55vw, 1.3rem)",
    lineHeight: 1.78,
    color: "hsl(30 10% 20%)",
    margin: "0 0 1.6rem",
  };

  const inlineRedLabel: React.CSSProperties = {
    fontFamily: "'IBM Plex Sans', sans-serif",
    fontSize: "0.7em",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "hsl(0 55% 42%)",
  };

  return (
    <section
      id="ten-weeks-of-archives"
      style={{
        position: "relative",
        background: "hsl(40 30% 94%)",
      }}
    >
      {/* ── Sticky title panel — stays still while body scrolls past ── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        {/* Chapter label — top left, same position as other sticky chapters */}
        <div
          style={{
            position: "absolute",
            top: "5rem",
            left: 0,
            paddingLeft: "clamp(1.5rem, 6vw, 5rem)",
            paddingRight: "clamp(3rem, 10vw, 8rem)",
          }}
        >
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.6rem",
              fontWeight: 500,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "hsl(30 10% 35%)",
              margin: 0,
            }}
          >
            00 — Ten Weeks of Archives
          </p>
        </div>

        {/* Centered editorial title card */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 clamp(1.5rem, 6vw, 5rem)",
          }}
        >
          <div style={{ maxWidth: "780px", textAlign: "center" }}>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 400,
                fontSize: "clamp(2.8rem, 6.5vw, 5.2rem)",
                lineHeight: 1.04,
                letterSpacing: "-0.015em",
                color: "hsl(30 10% 14%)",
                margin: "0 0 2rem",
              }}
            >
              Ten Weeks of Archives
            </h2>

            {/* Thin centered rule */}
            <div
              style={{
                width: "60px",
                height: "1px",
                background: "hsl(30 10% 60%)",
                margin: "0 auto 2rem",
              }}
            />

            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: "italic",
                fontSize: "clamp(1.05rem, 1.5vw, 1.2rem)",
                lineHeight: 1.5,
                color: "hsl(30 10% 30%)",
                margin: "0 0 0.9rem",
              }}
            >
              A project by the UCLA Urban Humanities Initiative and cityLAB,
              Spring 2026.
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.78rem",
                letterSpacing: "0.06em",
                color: "hsl(30 10% 38%)",
                margin: 0,
              }}
            >
              Evan Eshel · Isabel Filson · Hugo Fortin · Serafin Olguin ·
              Sarahy Torres
            </p>
          </div>
        </div>

        {/* Soft scroll cue at bottom */}
        <div
          style={{
            position: "absolute",
            bottom: "2.4rem",
            left: 0,
            right: 0,
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.55rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "hsl(30 10% 50%)",
              margin: 0,
            }}
          >
            Scroll
          </p>
        </div>
      </div>

      {/* ── Scrolling text column (overlaps the sticky panel) ── */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          marginTop: "-100vh",
        }}
      >
        {/* Initial spacer — the title card is fully visible first */}
        <div style={{ height: "100vh" }} />

        {/* Body paragraphs scroll past, one viewport at a time */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "0 clamp(1.5rem, 6vw, 5rem)",
            minHeight: "70vh",
            alignItems: "center",
          }}
        >
          <div
            style={{
              maxWidth: "640px",
              borderLeft: "1px solid hsl(30 10% 72%)",
              paddingLeft: "clamp(1.5rem, 3vw, 2.4rem)",
              background: "hsl(40 30% 94%)",
            }}
          >
            <p style={{ ...serifBody, color: "hsl(30 10% 16%)" }}>
              This story moves along three related paths. The main thread
              follows Christmas Tree Lane backward: from the surviving
              deodars, to Woodbury's vision, to the seed network, to the
              workers the archive barely recorded.
            </p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "0 clamp(1.5rem, 6vw, 5rem)",
            minHeight: "70vh",
            alignItems: "center",
          }}
        >
          <div
            style={{
              maxWidth: "640px",
              borderLeft: "1px solid hsl(30 10% 72%)",
              paddingLeft: "clamp(1.5rem, 3vw, 2.4rem)",
              background: "hsl(40 30% 94%)",
            }}
          >
            <p style={{ ...serifBody, margin: 0 }}>
              When a <span style={inlineRedLabel}>Pull This Thread</span>{" "}
              section appears, it opens a subthread: a deeper path into land,
              water, fire, Black community memory, imagined Altadenas, or the
              work of looking itself. You can enter a subthread and return to
              the same place in the main story.
            </p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "0 clamp(1.5rem, 6vw, 5rem)",
            minHeight: "70vh",
            alignItems: "center",
          }}
        >
          <div
            style={{
              maxWidth: "640px",
              borderLeft: "1px solid hsl(30 10% 72%)",
              paddingLeft: "clamp(1.5rem, 3vw, 2.4rem)",
              background: "hsl(40 30% 94%)",
            }}
          >
            <p style={{ ...serifBody, margin: 0 }}>
              When a <span style={inlineRedLabel}>Method Note</span> appears,
              the story turns toward process — how the record was handled, how
              a question became boxes, folders, labels, partial traces, and
              absences, and how a reader might begin a search of their own.
            </p>
          </div>
        </div>

        {/* Exit spacer */}
        <div style={{ height: "20vh" }} />
      </div>
    </section>
  );
}
