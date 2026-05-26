export default function HowToReadNote() {
  const serifBody: React.CSSProperties = {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: "clamp(1.08rem, 1.55vw, 1.24rem)",
    lineHeight: 1.78,
    color: "hsl(30 10% 20%)",
    margin: "0 0 1.5rem",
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
      style={{
        background: "hsl(40 30% 94%)",
        padding: "clamp(5rem, 14svh, 9rem) 0 clamp(5rem, 14svh, 9rem)",
      }}
    >
      <div
        style={{
          maxWidth: "780px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 6vw, 4rem)",
        }}
      >
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.7rem",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "hsl(30 10% 38%)",
            margin: "0 0 2.4rem",
          }}
        >
          00 — Ten Weeks of Archives
        </p>

        <h2
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 500,
            fontSize: "clamp(2.4rem, 5vw, 3.6rem)",
            lineHeight: 1.08,
            letterSpacing: "-0.01em",
            color: "hsl(30 10% 14%)",
            margin: "0 0 2rem",
          }}
        >
          Ten Weeks of Archives
        </h2>

        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(1.05rem, 1.5vw, 1.18rem)",
            lineHeight: 1.6,
            color: "hsl(30 10% 30%)",
            margin: "0 0 0.6rem",
          }}
        >
          A project by the UCLA Urban Humanities Initiative and cityLAB,
          Spring 2026.
        </p>
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.82rem",
            letterSpacing: "0.04em",
            color: "hsl(30 10% 35%)",
            margin: "0 0 3rem",
          }}
        >
          Evan Eshel · Isabel Filson · Hugo Fortin · Serafin Olguin · Sarahy
          Torres
        </p>

        <div
          style={{
            borderLeft: "1px solid hsl(30 10% 75%)",
            paddingLeft: "clamp(1.5rem, 3vw, 2.4rem)",
            maxWidth: "660px",
          }}
        >
          <p style={{ ...serifBody, color: "hsl(30 10% 18%)" }}>
            This story moves along three related paths. The main thread
            follows Christmas Tree Lane backward: from the surviving deodars,
            to Woodbury's vision, to the seed network, to the workers the
            archive barely recorded. The method notes pause the story to show
            how the record was handled: how a question became boxes, folders,
            labels, partial traces, and absences.
          </p>
          <p style={serifBody}>
            When a <span style={inlineRedLabel}>Pull This Thread</span>{" "}
            section appears, it opens a subthread: a deeper path into land,
            water, fire, Black community memory, imagined Altadenas, or the
            work of looking itself. You can enter a subthread and return to
            the same point in the main story.
          </p>
          <p style={{ ...serifBody, margin: 0 }}>
            When a <span style={inlineRedLabel}>Method Note</span> appears,
            the site turns toward process — how we searched, what we found,
            what we failed to find, and how you might begin a search of your
            own.
          </p>
        </div>
      </div>
    </section>
  );
}
