export interface MethodInterludeData {
  title: string;
  body: string;
  question: string;
  label?: string;
  layout?: "A" | "B";
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export default function MethodInterlude({
  title,
  body,
  question,
  label = "Method Note",
  layout = "A",
  image,
  imageAlt,
  imageCaption,
}: MethodInterludeData) {
  const isB = layout === "B" && Boolean(image);

  return (
    <section
      style={{
        background: "hsl(40 30% 94%)",
        minHeight: "92svh",
        display: "flex",
        alignItems: "center",
        padding: "clamp(4rem, 10svh, 7rem) 0",
        borderTop: "1px solid hsl(30 10% 88%)",
        borderBottom: "1px solid hsl(30 10% 88%)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: isB ? "1180px" : "780px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 6vw, 4rem)",
          display: isB ? "grid" : "block",
          gridTemplateColumns: isB ? "minmax(280px, 1fr) minmax(320px, 1fr)" : undefined,
          gap: isB ? "clamp(2.5rem, 5vw, 5rem)" : undefined,
          alignItems: isB ? "center" : undefined,
        }}
      >
        {isB && (
          <figure style={{ margin: 0 }}>
            <div
              style={{
                width: "100%",
                aspectRatio: "4 / 5",
                background: `url('${image}') center/cover no-repeat hsl(30 8% 14%)`,
              }}
              role="img"
              aria-label={imageAlt ?? ""}
            />
            {imageCaption && (
              <figcaption
                style={{
                  marginTop: "0.7rem",
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.62rem",
                  letterSpacing: "0.08em",
                  color: "hsl(30 10% 45%)",
                  lineHeight: 1.5,
                }}
              >
                {imageCaption}
              </figcaption>
            )}
          </figure>
        )}

        <TextColumn
          label={label}
          title={title}
          body={body}
          question={question}
          withLeftRule={!isB}
        />
      </div>
    </section>
  );
}

function TextColumn({
  label,
  title,
  body,
  question,
  withLeftRule,
}: {
  label: string;
  title: string;
  body: string;
  question: string;
  withLeftRule: boolean;
}) {
  return (
    <div
      style={{
        borderLeft: withLeftRule ? "1px solid hsl(30 10% 72%)" : "none",
        paddingLeft: withLeftRule ? "clamp(1.5rem, 3vw, 2.4rem)" : 0,
        maxWidth: "640px",
      }}
    >
      <p
        style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "0.62rem",
          letterSpacing: "0.24em",
          textTransform: "uppercase",
          color: "hsl(0 55% 42%)",
          margin: "0 0 1.6rem",
        }}
      >
        {label}
      </p>
      <h3
        style={{
          fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
          fontSize: "clamp(2rem, 4.6vw, 3.2rem)",
          fontWeight: 400,
          lineHeight: 1.1,
          letterSpacing: "-0.015em",
          color: "hsl(30 10% 12%)",
          margin: "0 0 1.8rem",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(1.05rem, 1.55vw, 1.2rem)",
          lineHeight: 1.78,
          color: "hsl(30 10% 22%)",
          margin: "0 0 2rem",
        }}
      >
        {body}
      </p>
      <p
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: "italic",
          fontSize: "clamp(1.1rem, 1.8vw, 1.3rem)",
          lineHeight: 1.5,
          color: "hsl(30 10% 18%)",
          margin: 0,
        }}
      >
        {question}
      </p>
    </div>
  );
}
