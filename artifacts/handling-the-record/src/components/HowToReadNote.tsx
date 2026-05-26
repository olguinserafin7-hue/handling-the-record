export default function HowToReadNote() {
  return (
    <section
      style={{
        background: "hsl(40 30% 94%)",
        minHeight: "52svh",
        display: "flex",
        alignItems: "center",
        padding: "clamp(3rem, 8svh, 5.5rem) 0",
        borderTop: "1px solid hsl(30 10% 88%)",
        borderBottom: "1px solid hsl(30 10% 88%)",
      }}
    >
      <div
        style={{
          maxWidth: "720px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 6vw, 4rem)",
        }}
      >
        <div
          style={{
            borderLeft: "1px solid hsl(30 10% 72%)",
            paddingLeft: "clamp(1.5rem, 3vw, 2.4rem)",
            maxWidth: "620px",
          }}
        >
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.62rem",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "hsl(30 10% 35%)",
              margin: "0 0 1.4rem",
            }}
          >
            How to Read This Site
          </p>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(1.05rem, 1.55vw, 1.22rem)",
              lineHeight: 1.78,
              color: "hsl(30 10% 18%)",
              margin: "0 0 1.4rem",
            }}
          >
            This story moves along three related paths. The main thread
            follows Christmas Tree Lane backward: from the surviving deodars,
            to Woodbury's vision, to the seed network, to the workers the
            archive barely recorded. The method notes pause the story to show
            how the record was handled: how a question became boxes, folders,
            labels, partial traces, and absences.
          </p>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(1.05rem, 1.55vw, 1.22rem)",
              lineHeight: 1.78,
              color: "hsl(30 10% 22%)",
              margin: "0 0 1.4rem",
            }}
          >
            When a{" "}
            <span
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72em",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "hsl(0 55% 42%)",
              }}
            >
              Pull This Thread
            </span>{" "}
            section appears, it opens a subthread: a deeper path into land,
            water, fire, Black community memory, imagined Altadenas, or the
            work of looking itself. You can enter a subthread and return to
            the same point in the main story.
          </p>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(1.05rem, 1.55vw, 1.22rem)",
              lineHeight: 1.78,
              color: "hsl(30 10% 22%)",
              margin: 0,
            }}
          >
            When a{" "}
            <span
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72em",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "hsl(0 55% 42%)",
              }}
            >
              Method Note
            </span>{" "}
            appears, the site turns toward process — how we searched, what we
            found, what we failed to find, and how you might begin a search of
            your own.
          </p>
        </div>
      </div>
    </section>
  );
}
