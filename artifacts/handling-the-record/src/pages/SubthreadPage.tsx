import { useEffect } from "react";
import { Link, useRoute, useLocation } from "wouter";
import { subthreads } from "../data/subthreads";
import type { SubthreadSection, InlineExternalLink } from "../data/subthreads";
import { markReturnToMain } from "../lib/scrollRestore";

function externalLinkNode(
  link: InlineExternalLink,
  key: string | number,
): React.ReactNode {
  return (
    <a
      key={key}
      className="inline-thread-link"
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.ariaLabel}
    >
      {link.word}
    </a>
  );
}

function renderLineWithExternalLinks(
  line: string,
  links: InlineExternalLink[],
): React.ReactNode {
  const hits: { start: number; end: number; link: InlineExternalLink }[] = [];
  for (const link of links) {
    const idx = line.indexOf(link.word);
    if (idx === -1) continue;
    hits.push({ start: idx, end: idx + link.word.length, link });
  }
  hits.sort((a, b) => a.start - b.start);
  const placed: typeof hits = [];
  for (const h of hits) {
    if (placed.length === 0 || h.start >= placed[placed.length - 1]!.end) {
      placed.push(h);
    }
  }
  if (placed.length === 0) return line;
  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  placed.forEach((h, i) => {
    if (h.start > cursor) nodes.push(line.slice(cursor, h.start));
    nodes.push(externalLinkNode(h.link, `ext-${i}`));
    cursor = h.end;
  });
  if (cursor < line.length) nodes.push(line.slice(cursor));
  return <>{nodes}</>;
}

function renderLineWithExternalLink(
  line: string,
  link: InlineExternalLink | undefined,
): React.ReactNode {
  if (!link || !line.includes(link.word)) return line;
  const idx = line.lastIndexOf(link.word);
  const before = line.slice(0, idx);
  const after = line.slice(idx + link.word.length);
  return (
    <>
      {before}
      {externalLinkNode(link, "ext")}
      {after}
    </>
  );
}

const ARCHIVE_BADGE = {
  ghost:        { label: "[Ghost]",         color: "hsl(0 40% 48%)" },
  confirmed:    { label: "[Confirmed]",     color: "hsl(140 32% 42%)" },
  partial:      { label: "[Partial Trace]", color: "hsl(35 55% 45%)" },
  "field-note": { label: "[Field Note]",   color: "hsl(210 28% 52%)" },
};

function Section({ section }: { section: SubthreadSection }) {
  const col: React.CSSProperties = {
    maxWidth: "680px",
    margin: "0 auto",
    padding: "0 clamp(1.5rem, 5vw, 3rem)",
  };

  if (section.type === "text") {
    return (
      <div style={{ ...col, marginBottom: "clamp(1.8rem, 3svh, 2.5rem)" }}>
        {section.content?.split("\n\n").map((para, i) => (
          <p
            key={i}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(1.125rem, 1.5vw, 1.25rem)",
              lineHeight: 1.75,
              color: "hsl(30 10% 15%)",
              marginTop: i > 0 ? "1.4rem" : 0,
            }}
          >
            {para.split("\n").map((line, li, arr) => (
              <span key={li}>
                {section.inlineExternalLinks && section.inlineExternalLinks.length > 0
                  ? renderLineWithExternalLinks(line, section.inlineExternalLinks)
                  : renderLineWithExternalLink(line, section.inlineExternalLink)}
                {li < arr.length - 1 && <br />}
              </span>
            ))}
          </p>
        ))}
      </div>
    );
  }

  if (section.type === "pull-quote") {
    return (
      <div
        style={{
          maxWidth: "820px",
          margin: "clamp(2.5rem, 5svh, 4rem) auto",
          padding: "0 clamp(1.5rem, 8vw, 6rem)",
          borderLeft: "2px solid hsl(0 55% 42%)",
        }}
      >
        <blockquote
          style={{
            fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
            fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
            fontWeight: 300,
            fontStyle: "italic",
            lineHeight: 1.25,
            letterSpacing: "-0.01em",
            color: "hsl(30 10% 14%)",
            marginBottom: section.attribution ? "1rem" : 0,
          }}
        >
          &ldquo;{section.quote}&rdquo;
        </blockquote>
        {section.attribution && (
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.72rem",
              color: "hsl(30 10% 48%)",
              letterSpacing: "0.03em",
              fontStyle: "italic",
              lineHeight: 1.6,
            }}
          >
            — {section.attribution}
          </p>
        )}
      </div>
    );
  }

  if (section.type === "archive-note") {
    return (
      <div style={{ ...col, marginBottom: "clamp(1.8rem, 3svh, 2.5rem)" }}>
        <div
          style={{
            borderLeft: "2px solid hsl(0 55% 42%)",
            paddingLeft: "1rem",
          }}
        >
          {section.archiveStatus && (
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72rem",
                letterSpacing: "0.1em",
                color: ARCHIVE_BADGE[section.archiveStatus].color,
                marginBottom: "0.4rem",
                fontStyle: "italic",
              }}
            >
              {ARCHIVE_BADGE[section.archiveStatus].label}
            </p>
          )}
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.95rem",
              color: "hsl(30 10% 35%)",
              lineHeight: 1.65,
              fontStyle: "italic",
            }}
          >
            {renderLineWithExternalLink(
              section.archiveNote ?? "",
              section.inlineExternalLink,
            )}
          </p>
        </div>
      </div>
    );
  }

  if (section.type === "researcher" && section.researcherName) {
    return (
      <div style={{ ...col, marginBottom: "clamp(1.8rem, 3svh, 2.5rem)" }}>
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.72rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "hsl(0 55% 42%)",
            marginBottom: "0.7rem",
          }}
        >
          {section.researcherName}&apos;s note
        </p>
        <div
          style={{
            background: "hsl(40 20% 89%)",
            borderLeft: "1px solid hsl(30 10% 72%)",
            padding: "1.4rem 1.8rem",
          }}
        >
          {section.content?.split("\n\n").map((para, i) => (
            <p
              key={i}
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(1.0625rem, 1.4vw, 1.2rem)",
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
      </div>
    );
  }

  if (section.type === "book-covers" && section.bookCovers?.length) {
    return (
      <div
        style={{
          ...col,
          marginTop: "clamp(1.2rem, 2svh, 1.8rem)",
          marginBottom: "clamp(1.8rem, 3svh, 2.5rem)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            gap: "clamp(0.8rem, 2vw, 1.6rem)",
            flexWrap: "wrap",
          }}
        >
          {section.bookCovers.map((cover) => (
            <figure
              key={cover.src}
              style={{
                margin: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "clamp(96px, 14vw, 140px)",
              }}
            >
              <img
                src={cover.src}
                alt={cover.title}
                loading="lazy"
                style={{
                  display: "block",
                  width: "100%",
                  height: "auto",
                  filter: "grayscale(35%) contrast(0.94)",
                  boxShadow: "0 2px 10px rgba(40, 30, 20, 0.18)",
                }}
              />
              <figcaption
                style={{
                  marginTop: "0.55rem",
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "0.78rem",
                  color: "hsl(30 10% 42%)",
                  textAlign: "center",
                  lineHeight: 1.4,
                }}
              >
                {cover.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    );
  }

  if (section.type === "heading") {
    return (
      <div
        style={{
          maxWidth: "680px",
          margin: "clamp(3rem, 5svh, 4rem) auto 0.5rem",
          padding: "0 clamp(1.5rem, 5vw, 3rem)",
        }}
      >
        <div
          style={{
            height: "1px",
            background: "hsl(30 10% 82%)",
            marginBottom: "2rem",
          }}
        />
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
            fontSize: "clamp(1.4rem, 2.8vw, 2.2rem)",
            fontWeight: 300,
            lineHeight: 1.1,
            letterSpacing: "-0.01em",
            color: "hsl(30 10% 14%)",
          }}
        >
          {section.content}
        </h3>
      </div>
    );
  }

  if (section.type === "pdf-gallery" && section.pdfItems?.length) {
    return (
      <div
        style={{
          maxWidth: "820px",
          margin: "clamp(2rem, 4svh, 3rem) auto",
          padding: "0 clamp(1.5rem, 5vw, 3rem)",
        }}
        className="pdf-gallery"
      >
        {section.pdfItems.map((item, i) => (
          <figure
            key={`${item.src}-${i}`}
            className="pdf-item"
            style={{ margin: 0 }}
          >
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.66rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "hsl(30 10% 42%)",
                margin: 0,
              }}
            >
              {item.label ?? "Archival Document"}
            </p>
            <h4
              style={{
                fontFamily:
                  "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
                fontSize: "clamp(1.15rem, 2vw, 1.55rem)",
                fontWeight: 400,
                lineHeight: 1.18,
                letterSpacing: "-0.005em",
                color: "hsl(30 10% 14%)",
                margin: "0.5rem 0 0.15rem",
              }}
            >
              {item.title}
            </h4>
            {item.dateRange && (
              <p
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.72rem",
                  color: "hsl(30 10% 45%)",
                  letterSpacing: "0.02em",
                  margin: "0 0 0.85rem",
                }}
              >
                {item.dateRange}
              </p>
            )}
            <iframe
              src={item.src}
              title={item.title}
              className="pdf-viewer"
              loading="lazy"
            />
            <div className="pdf-mobile-fallback">
              <p
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.78rem",
                  color: "hsl(30 10% 38%)",
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                Embedded PDF viewers are unreliable on small screens.{" "}
                <a
                  href={item.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open PDF: ${item.title}`}
                  style={{
                    color: "hsl(30 10% 22%)",
                    textDecoration: "underline",
                    textDecorationStyle: "dotted",
                    textUnderlineOffset: "0.18em",
                  }}
                >
                  Open this page in a new tab
                </a>
                .
              </p>
            </div>
            <figcaption className="pdf-caption">{item.caption}</figcaption>
            <p style={{ margin: "0.6rem 0 0" }}>
              <a
                href={item.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open PDF: ${item.title}`}
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.78rem",
                  letterSpacing: "0.04em",
                  color: "hsl(30 10% 22%)",
                  textDecoration: "none",
                  borderBottom: "1px solid hsl(30 10% 55%)",
                  paddingBottom: "1px",
                }}
              >
                Open PDF \u2192
              </a>
            </p>
          </figure>
        ))}
      </div>
    );
  }

  if (section.type === "image" && section.imagePath) {
    return (
      <div
        style={{
          maxWidth: "820px",
          margin: "clamp(1rem, 2svh, 1.5rem) auto",
          padding: "0 clamp(1.5rem, 5vw, 3rem)",
        }}
      >
        <img
          src={section.imagePath}
          alt={section.imageCaption ?? ""}
          style={{ display: "block", width: "100%", filter: "grayscale(8%)" }}
        />
        {(section.imageCaption || section.imageInstitution) && (
          <div
            style={{
              marginTop: "0.5rem",
              borderTop: "1px solid hsl(30 10% 84%)",
              paddingTop: "0.45rem",
            }}
          >
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72rem",
                color: "hsl(30 10% 50%)",
                lineHeight: 1.55,
                fontStyle: "italic",
              }}
            >
              {section.imageAuthor && <span>{section.imageAuthor} — </span>}
              {section.imageCaption && <span>{section.imageCaption}</span>}
              {section.imageDate && <span> — {section.imageDate}</span>}
              {section.imageInstitution && (
                <span style={{ display: "block" }}>{section.imageInstitution}</span>
              )}
            </p>
          </div>
        )}
      </div>
    );
  }

  return null;
}

export default function SubthreadPage() {
  const [, params] = useRoute("/subthreads/:slug");
  const [, navigate] = useLocation();
  const slug = params?.slug ?? "";
  const subthread = subthreads.find((s) => s.slug === slug);

  // Always start subthread pages at the top
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [slug]);

  const handleReturnToMain = (e: React.MouseEvent) => {
    e.preventDefault();
    markReturnToMain();
    navigate("/");
  };

  if (!subthread) {
    return (
      <div
        style={{
          minHeight: "100svh",
          background: "hsl(40 30% 94%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "2rem",
            fontWeight: 300,
            color: "hsl(30 10% 28%)",
          }}
        >
          Subthread not found.
        </p>
        <Link href="/subthreads">
          <span
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.72rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#9d3b32",
              cursor: "pointer",
            }}
          >
            ← Back to Subthreads
          </span>
        </Link>
      </div>
    );
  }

  if (subthread.status === "in-preparation") {
    return (
      <div
        style={{
          minHeight: "100svh",
          background: "hsl(40 30% 94%)",
          display: "flex",
          flexDirection: "column",
        }}
      >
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
          <a
            href="/"
            onClick={handleReturnToMain}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "0.88rem",
              fontStyle: "italic",
              color: "hsl(30 10% 22%)",
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            Handling the Record
          </a>
          <Link href="/subthreads">
            <span
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#9d3b32",
                cursor: "pointer",
              }}
            >
              ← All Subthreads
            </span>
          </Link>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "clamp(3rem, 8svh, 6rem) clamp(1.5rem, 5vw, 3rem)",
          }}
        >
          <div style={{ maxWidth: "560px", textAlign: "center" }}>
            {subthread.category && (
              <p
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.72rem",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "#9d3b32",
                  marginBottom: "1.2rem",
                }}
              >
                {subthread.category}
              </p>
            )}
            <h1
              style={{
                fontFamily:
                  "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
                fontSize: "clamp(2rem, 5vw, 3.6rem)",
                fontWeight: 300,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                color: "hsl(30 10% 12%)",
                marginBottom: "1.5rem",
              }}
            >
              {subthread.title}
            </h1>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "1.1rem",
                lineHeight: 1.75,
                color: "hsl(30 10% 35%)",
                marginBottom: "2.5rem",
              }}
            >
              {subthread.summary}
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "hsl(30 10% 55%)",
                fontStyle: "italic",
              }}
            >
              This subthread is in preparation.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100svh", background: "hsl(40 30% 94%)" }}>
      {/* Sticky mini header */}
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
        <a
          href="/"
          onClick={handleReturnToMain}
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "0.88rem",
            fontStyle: "italic",
            color: "hsl(30 10% 22%)",
            cursor: "pointer",
            textDecoration: "none",
          }}
        >
          Handling the Record
        </a>
        <a
          href="/"
          onClick={handleReturnToMain}
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.72rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "hsl(0 55% 42%)",
            cursor: "pointer",
            textDecoration: "none",
          }}
        >
          ← Return to main thread
        </a>
      </div>

      {/* Opening image */}
      {subthread.openingImage && (
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "60svh",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url('${subthread.openingImage}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "grayscale(12%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, rgba(10,8,5,0.18) 0%, rgba(10,8,5,0.72) 100%)",
            }}
          />
          {(subthread.openingImageCaption ||
            subthread.openingImageAuthor ||
            subthread.openingImageInstitution) && (
            <div
              style={{
                position: "absolute",
                bottom: "1.2rem",
                right: "1.5rem",
                textAlign: "right",
              }}
            >
              <p
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.72rem",
                  color: "rgba(228, 220, 205, 0.75)",
                  lineHeight: 1.5,
                  textShadow: "0 1px 4px rgba(0,0,0,0.45)",
                }}
              >
                {subthread.openingImageAuthor && (
                  <span>{subthread.openingImageAuthor} — </span>
                )}
                {subthread.openingImageCaption && (
                  <span style={{ fontStyle: "italic" }}>
                    {subthread.openingImageCaption}
                  </span>
                )}
                {subthread.openingImageDate && (
                  <span> — {subthread.openingImageDate}</span>
                )}
                {subthread.openingImageInstitution && (
                  <>
                    <br />
                    <span>{subthread.openingImageInstitution}</span>
                  </>
                )}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Subthread header */}
      <div
        style={{
          maxWidth: "680px",
          margin: "0 auto",
          padding:
            "clamp(3rem, 5svh, 4.5rem) clamp(1.5rem, 5vw, 3rem) clamp(2rem, 3svh, 3rem)",
          borderBottom: "1px solid hsl(30 10% 82%)",
        }}
      >
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.72rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "hsl(0 55% 42%)",
            marginBottom: "1rem",
          }}
        >
          {subthread.threadLabel} — Handling the Record
        </p>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
            fontSize: "clamp(2.2rem, 6vw, 5rem)",
            fontWeight: 300,
            lineHeight: 1.02,
            letterSpacing: "-0.025em",
            color: "hsl(30 10% 10%)",
            marginBottom: "1.2rem",
          }}
        >
          {subthread.title}
        </h1>
        {subthread.subtitle && (
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(1.0625rem, 1.8vw, 1.3rem)",
              fontStyle: "italic",
              lineHeight: 1.55,
              color: "hsl(30 10% 38%)",
              marginBottom: "1.2rem",
            }}
          >
            {subthread.subtitle}
          </p>
        )}
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.95rem",
            color: "hsl(30 10% 42%)",
            lineHeight: 1.65,
          }}
        >
          {subthread.summary}
        </p>
      </div>

      {/* Rule */}
      <div
        style={{
          maxWidth: "680px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 5vw, 3rem)",
        }}
      >
        <div
          style={{
            height: "1px",
            background: "hsl(30 10% 82%)",
            margin: "clamp(2rem, 4svh, 3rem) 0",
          }}
        />
      </div>

      {/* Body sections */}
      {subthread.sections.map((section, i) => (
        <Section key={i} section={section} />
      ))}

      {/* Return to main thread */}
      <div
        style={{
          maxWidth: "680px",
          margin: "clamp(2rem, 5svh, 4rem) auto 0",
          padding:
            "clamp(3rem, 6svh, 5rem) clamp(1.5rem, 5vw, 3rem)",
          borderTop: "1px solid hsl(30 10% 82%)",
        }}
      >
        <a
          href="/"
          onClick={handleReturnToMain}
          style={{ cursor: "pointer", textDecoration: "none", display: "block" }}
        >
          <div>
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "hsl(0 55% 42%)",
                marginBottom: "0.5rem",
              }}
            >
              Return to main thread
            </p>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(1.4rem, 3vw, 2.2rem)",
                fontWeight: 300,
                color: "hsl(30 10% 18%)",
                letterSpacing: "-0.01em",
              }}
            >
              Handling the Record ↗
            </p>
          </div>
        </a>
      </div>

      {/* Footer */}
      <div
        style={{
          borderTop: "1px solid hsl(30 10% 82%)",
          padding: "1.5rem 0",
          marginTop: "clamp(2rem, 4svh, 3rem)",
          textAlign: "center",
          background: "hsl(40 25% 93%)",
        }}
      >
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.72rem",
            color: "hsl(30 10% 52%)",
            letterSpacing: "0.08em",
          }}
        >
          Handling the Record — UCLA Urban Humanities — {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}
