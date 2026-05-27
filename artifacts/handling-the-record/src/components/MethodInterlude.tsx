import { Link } from "wouter";
import { saveMainThreadPosition } from "../lib/scrollRestore";

export interface MethodInterludeData {
  title: string;
  body: string;
  fromNotebook: string;
  archiveMove: string;
  secondaryArchiveMove?: string;
  whatWeNoticed: string;
  cta?: { label: string; href: string };
  anchorId?: string;
  label?: string;
  layout?: "A" | "B";
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export default function MethodInterlude({
  title,
  body,
  fromNotebook,
  archiveMove,
  secondaryArchiveMove,
  whatWeNoticed,
  cta,
  anchorId,
  label = "Method Note",
  layout = "A",
  image,
  imageAlt,
  imageCaption,
}: MethodInterludeData) {
  const isB = layout === "B" && Boolean(image);

  return (
    <section
      id={anchorId}
      style={{
        background: "hsl(40 30% 94%)",
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        padding: "clamp(8rem, 18svh, 12rem) clamp(1.5rem, 8vw, 6rem)",
        marginBottom: "10svh",
        borderTop: "1px solid hsl(30 10% 88%)",
        borderBottom: "1px solid hsl(30 10% 88%)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: isB ? "1180px" : "760px",
          margin: "0 auto",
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
                  fontSize: "0.72rem",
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
          fromNotebook={fromNotebook}
          archiveMove={archiveMove}
          secondaryArchiveMove={secondaryArchiveMove}
          whatWeNoticed={whatWeNoticed}
          cta={cta}
          anchorId={anchorId}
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
  fromNotebook,
  archiveMove,
  secondaryArchiveMove,
  whatWeNoticed,
  cta,
  anchorId,
  withLeftRule,
}: {
  label: string;
  title: string;
  body: string;
  fromNotebook: string;
  archiveMove: string;
  secondaryArchiveMove?: string;
  whatWeNoticed: string;
  cta?: { label: string; href: string };
  anchorId?: string;
  withLeftRule: boolean;
}) {
  const sectionLabel: React.CSSProperties = {
    fontFamily: "'IBM Plex Sans', sans-serif",
    fontSize: "0.72rem",
    letterSpacing: "0.24em",
    textTransform: "uppercase",
    color: "hsl(0 55% 42%)",
    margin: "0 0 0.75rem",
  };

  const serifBody: React.CSSProperties = {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: "clamp(1.05rem, 1.55vw, 1.2rem)",
    lineHeight: 1.78,
    color: "hsl(30 10% 22%)",
    margin: 0,
  };

  return (
    <div
      style={{
        display: withLeftRule ? "grid" : "block",
        gridTemplateColumns: withLeftRule ? "1px minmax(0, 720px)" : undefined,
        columnGap: withLeftRule ? "clamp(2rem, 4vw, 4rem)" : undefined,
        alignItems: withLeftRule ? "start" : undefined,
        maxWidth: withLeftRule ? "none" : "640px",
      }}
    >
      {withLeftRule && (
        <div
          style={{
            width: "1px",
            minHeight: "320px",
            alignSelf: "stretch",
            background: "hsl(30 10% 18% / 0.18)",
          }}
        />
      )}
      <div style={{ paddingTop: withLeftRule ? "0.5rem" : 0 }}>
        <p style={sectionLabel}>{label}</p>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
            color: "hsl(30 10% 38%)",
            margin: "0 0 1.6rem",
            letterSpacing: "0.005em",
          }}
        >
          {fromNotebook}
        </p>
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
            fontSize: "clamp(2rem, 4.6vw, 3.2rem)",
            fontWeight: 400,
            lineHeight: 1.1,
            letterSpacing: "-0.015em",
            color: "hsl(30 10% 12%)",
            margin: "0 0 2rem",
          }}
        >
          {title}
        </h3>
        {body.split(/\n\n+/).map((para, i, arr) => (
          <p
            key={i}
            style={{
              ...serifBody,
              margin: i === arr.length - 1 ? "0 0 2.5rem" : "0 0 1.2rem",
            }}
          >
            {para}
          </p>
        ))}

        <p style={sectionLabel}>Archive Move</p>
        <p style={{ ...serifBody, margin: cta ? "0 0 1.4rem" : "0 0 2.5rem" }}>
          {archiveMove}
        </p>

        {cta && (
          <p style={{ margin: "0 0 2.5rem" }}>
            <Link
              href={cta.href}
              onClick={() =>
                saveMainThreadPosition(anchorId ?? "main-story")
              }
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.78rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "hsl(0 55% 42%)",
                textDecoration: "underline",
                textDecorationThickness: "1px",
                textUnderlineOffset: "0.3em",
                textDecorationColor: "hsl(0 55% 42% / 0.45)",
              }}
            >
              {cta.label}
            </Link>
          </p>
        )}

        {secondaryArchiveMove && (
          <p style={{ ...serifBody, margin: "0 0 2.5rem" }}>
            {secondaryArchiveMove}
          </p>
        )}

        <p style={sectionLabel}>What We Noticed</p>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(1.1rem, 1.65vw, 1.25rem)",
            lineHeight: 1.6,
            color: "hsl(30 10% 18%)",
            margin: 0,
          }}
        >
          {whatWeNoticed}
        </p>
      </div>
    </div>
  );
}
