export default function HowToReadNote() {
  const serifBody: React.CSSProperties = {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: "clamp(1.18rem, 1.7vw, 1.42rem)",
    lineHeight: 1.78,
    color: "hsl(30 10% 18%)",
    margin: 0,
  };

  const inlineLabel: React.CSSProperties = {
    display: "inline-block",
    margin: "0 0.35em",
    fontFamily: "'IBM Plex Sans', sans-serif",
    fontSize: "0.72em",
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    whiteSpace: "nowrap",
    color: "#9d3b32",
  };

  const beatWrap: React.CSSProperties = {
    minHeight: "68svh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0 clamp(1.5rem, 6vw, 5rem)",
    marginTop: "8svh",
  };

  const beatColumn: React.CSSProperties = {
    maxWidth: "640px",
    width: "100%",
    borderLeft: "1px solid hsl(30 10% 72%)",
    paddingLeft: "clamp(1.5rem, 3vw, 2.4rem)",
  };

  return (
    <section
      id="ten-weeks-of-archives"
      style={{
        background: "hsl(40 30% 94%)",
        padding: "clamp(5rem, 12svh, 8rem) 0 clamp(5rem, 12svh, 8rem)",
        position: "relative",
      }}
    >
      {/* Sticky chapter label — stays visible while beats scroll past */}
      <div
        style={{
          position: "sticky",
          top: "5rem",
          zIndex: 2,
          padding: "0 clamp(1.5rem, 6vw, 5rem)",
          marginBottom: "clamp(4rem, 10svh, 7rem)",
          pointerEvents: "none",
        }}
      >
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.72rem",
            fontWeight: 500,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "hsl(30 10% 45%)",
            margin: 0,
            display: "inline-block",
            background: "hsl(40 30% 94% / 0.92)",
            backdropFilter: "blur(2px)",
            padding: "0.4rem 0.6rem 0.4rem 0",
          }}
        >
          00 — Ten Weeks of Archives
        </p>
      </div>

      {/* Beat 0 — framing: ten weeks of archival research */}
      <div style={{ ...beatWrap, marginTop: 0 }}>
        <div style={beatColumn}>
          <p style={serifBody}>
            This website comes out of ten weeks of archival research into
            Altadena, Christmas Tree Lane, and the people the record barely
            held. We entered the archive through one question — why did
            these trees survive, and who planted them? — and found ourselves
            moving through boxes, folders, photographs, maps, silences, and
            partial traces.
          </p>
        </div>
      </div>

      {/* Beat 1 — three related paths */}
      <div style={beatWrap}>
        <div style={beatColumn}>
          <p style={serifBody}>
            This story moves along three related paths. The main thread
            follows Christmas Tree Lane backward: from the surviving deodars,
            to Woodbury's vision, to the seed network, to the workers the
            archive barely recorded.
          </p>
        </div>
      </div>

      {/* Beat 2 — Follow a Thread */}
      <div style={beatWrap}>
        <div style={beatColumn}>
          <p style={serifBody}>
            When a <span style={inlineLabel}>Follow a Thread</span> section
            appears, it opens a subthread: a deeper path into land, water,
            fire, Black community memory, imagined Altadenas, or the work of
            looking itself. You can enter a subthread and return to the same
            place in the main story.
          </p>
        </div>
      </div>

      {/* Beat 3 — Method Note */}
      <div style={beatWrap}>
        <div style={beatColumn}>
          <p style={serifBody}>
            When a <span style={inlineLabel}>Method Note</span> appears, the
            story turns toward process — how the record was handled, how a
            question became boxes, folders, labels, partial traces, and
            absences, and what it felt like to search through an archive
            that was both generous and incomplete.
          </p>
        </div>
      </div>

      {/* Beat 4 — closing framing */}
      <div style={beatWrap}>
        <div style={beatColumn}>
          <p style={serifBody}>
            We share this not as a finished history, but as an account of
            an archival experience: what we found, what we could not find,
            and what questions remain open.
          </p>
        </div>
      </div>

      {/* Final beat — project credits & names */}
      <div
        style={{
          ...beatWrap,
          minHeight: "42svh",
          marginTop: "14svh",
        }}
      >
        <div style={{ maxWidth: "640px", width: "100%", textAlign: "center" }}>
          <div
            style={{
              width: "48px",
              height: "1px",
              background: "hsl(30 10% 60%)",
              margin: "0 auto 1.8rem",
            }}
          />
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic",
              fontSize: "clamp(1.125rem, 1.4vw, 1.25rem)",
              lineHeight: 1.7,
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
    </section>
  );
}
