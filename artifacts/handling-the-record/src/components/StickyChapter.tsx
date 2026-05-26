import { useLocation } from "wouter";
import type {
  Chapter,
  TextBeat,
  ArchiveStatus,
  InlineThreadLink,
  InlineExternalLink,
} from "../data/chapters";
import { saveMainThreadPosition } from "../lib/scrollRestore";

const ARCHIVE_BADGE: Record<ArchiveStatus, { label: string; color: string }> = {
  ghost:        { label: "[Ghost]",         color: "hsl(0 40% 60%)" },
  confirmed:    { label: "[Confirmed]",     color: "hsl(140 32% 52%)" },
  partial:      { label: "[Partial Trace]", color: "hsl(35 55% 55%)" },
  "field-note": { label: "[Field Note]",   color: "hsl(210 28% 62%)" },
};

function renderBodyWithInlineLink(
  text: string,
  link: InlineThreadLink | undefined,
  onNavigate: (slug: string) => void,
): React.ReactNode {
  if (!link || !text.includes(link.word)) return text;
  const parts = text.split(link.word);
  const nodes: React.ReactNode[] = [];
  parts.forEach((part, i) => {
    if (i > 0) {
      nodes.push(
        <a
          key={`thread-link-${i}`}
          className="inline-thread-link"
          href={`/subthreads/${link.slug}`}
          title={link.tooltip}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(link.slug);
          }}
        >
          {link.word}
        </a>,
      );
    }
    nodes.push(part);
  });
  return nodes;
}

function renderBodyWithExternalLink(
  node: React.ReactNode,
  link: InlineExternalLink | undefined,
): React.ReactNode {
  if (!link) return node;
  const wrap = (text: string, keyPrefix: string): React.ReactNode => {
    const idx = text.lastIndexOf(link.word);
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <a
          key={`${keyPrefix}-ext`}
          className="inline-thread-link"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.ariaLabel}
        >
          {link.word}
        </a>
        {text.slice(idx + link.word.length)}
      </>
    );
  };
  if (typeof node === "string") return wrap(node, "str");
  if (Array.isArray(node)) {
    return node.map((n, i) =>
      typeof n === "string" ? <span key={i}>{wrap(n, `arr-${i}`)}</span> : n,
    );
  }
  return node;
}

function DarkBeat({
  beat,
  chapterId,
}: {
  beat: TextBeat;
  chapterId: string;
}) {
  const [, navigate] = useLocation();
  const handleInlineNavigate = (slug: string) => {
    saveMainThreadPosition(chapterId, beat.id);
    navigate(`/subthreads/${slug}`);
  };
  const wrapStyle: React.CSSProperties = {
    minHeight: "70vh",
    display: "flex",
    alignItems: "center",
    padding: "0 clamp(1.5rem, 6vw, 5rem)",
  };

  if (beat.type === "quote") {
    const headlineContent = beat.headline
      ? renderBodyWithExternalLink(
          renderBodyWithInlineLink(
            beat.headline,
            beat.inlineThreadLink,
            handleInlineNavigate,
          ),
          beat.inlineExternalLink,
        )
      : null;
    return (
      <div
        style={{
          ...wrapStyle,
          justifyContent: beat.align === "center" ? "center" : "flex-start",
        }}
      >
        <div style={{ maxWidth: "640px" }}>
          {beat.label && (
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "hsl(0 55% 55%)",
                marginBottom: "1.2rem",
              }}
            >
              {beat.label}
            </p>
          )}
          {(() => {
            const hasLink = Boolean(
              beat.inlineThreadLink || beat.inlineExternalLink,
            );
            const baseStyle: React.CSSProperties = {
              fontFamily:
                "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
              fontWeight: 300,
              letterSpacing: "-0.02em",
              color: "#f2ede4",
              whiteSpace: "pre-line",
              textAlign: beat.align === "center" ? "center" : "left",
            };
            const sizeStyle: React.CSSProperties = hasLink
              ? {}
              : {
                  fontSize: "clamp(1.5rem, 3vw, 2.4rem)",
                  lineHeight: 1.25,
                };
            return (
              <h2
                className={hasLink ? "linked-story-beat" : undefined}
                style={{ ...baseStyle, ...sizeStyle }}
              >
                {headlineContent}
              </h2>
            );
          })()}
        </div>
      </div>
    );
  }

  if (beat.type === "image" && beat.imagePath) {
    return (
      <div
        style={{
          ...wrapStyle,
          alignItems: "center",
          justifyContent: "flex-start",
        }}
      >
        <figure style={{ margin: 0, maxWidth: "640px", width: "100%" }}>
          <img
            src={beat.imagePath}
            alt={beat.imageAlt ?? ""}
            loading="lazy"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              filter: "grayscale(55%) contrast(0.96)",
              boxShadow: "0 14px 44px rgba(0,0,0,0.5)",
            }}
          />
          {(beat.imageCaption || beat.imageCredit) && (
            <figcaption
              style={{
                marginTop: "0.85rem",
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72rem",
                letterSpacing: "0.06em",
                color: "rgba(220, 210, 196, 0.72)",
                fontStyle: "italic",
                lineHeight: 1.5,
              }}
            >
              {beat.imageCaption}
              {beat.imageCredit && (
                <span
                  style={{
                    display: "block",
                    marginTop: "0.25rem",
                    fontStyle: "normal",
                    color: "rgba(200, 192, 178, 0.5)",
                    letterSpacing: "0.08em",
                  }}
                >
                  {beat.imageCredit}
                </span>
              )}
            </figcaption>
          )}
        </figure>
      </div>
    );
  }

  if (beat.type === "archive") {
    return (
      <div style={wrapStyle}>
        <div
          style={{
            maxWidth: "520px",
            borderLeft: "2px solid hsl(0 55% 42%)",
            paddingLeft: "1.4rem",
          }}
        >
          {beat.archiveStatus && (
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72rem",
                color: ARCHIVE_BADGE[beat.archiveStatus].color,
                fontStyle: "italic",
                letterSpacing: "0.05em",
                marginBottom: "0.6rem",
              }}
            >
              {ARCHIVE_BADGE[beat.archiveStatus].label}
            </p>
          )}
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(1.0625rem, 1.4vw, 1.2rem)",
              color: "rgba(210, 200, 185, 0.78)",
              lineHeight: 1.75,
              fontStyle: "italic",
            }}
          >
            {beat.archiveNote}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={wrapStyle}>
      <div style={{ maxWidth: "520px" }}>
        {beat.label && (
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.72rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "hsl(0 55% 55%)",
              marginBottom: "1rem",
            }}
          >
            {beat.label}
          </p>
        )}
        {beat.headline && (
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
              fontSize: "clamp(1.6rem, 3.5vw, 3rem)",
              fontWeight: 300,
              lineHeight: 1.12,
              letterSpacing: "-0.015em",
              color: "#f2ede4",
              marginBottom: "1.2rem",
            }}
          >
            {renderBodyWithExternalLink(
              renderBodyWithInlineLink(
                beat.headline,
                beat.inlineThreadLink,
                handleInlineNavigate,
              ),
              beat.inlineExternalLink,
            )}
          </h2>
        )}
        {beat.body && (
          <div>
            {beat.body.split("\n").map((line, i) =>
              line === "" ? (
                <div key={i} style={{ height: "0.8rem" }} />
              ) : (
                <p
                  key={i}
                  className={beat.inlineThreadLink ? "linked-story-beat" : undefined}
                  style={
                    beat.editorial
                      ? {
                          fontFamily:
                            "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
                          fontSize: "clamp(1.75rem, 3vw, 3.6rem)",
                          fontWeight: 400,
                          letterSpacing: "-0.01em",
                          color: "#f2ede4",
                          lineHeight: 1.28,
                          maxWidth: "850px",
                        }
                      : beat.inlineThreadLink
                      ? {
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontSize: "clamp(1.35rem, 2vw, 2.4rem)",
                          color: "rgba(232, 222, 208, 0.92)",
                          lineHeight: 1.38,
                          letterSpacing: "-0.01em",
                          maxWidth: "920px",
                        }
                      : {
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontSize: "clamp(1.125rem, 1.5vw, 1.3rem)",
                          color: "rgba(220, 210, 196, 0.78)",
                          lineHeight: 1.82,
                        }
                  }
                >
                  {renderBodyWithExternalLink(
                    renderBodyWithInlineLink(
                      line,
                      beat.inlineThreadLink,
                      handleInlineNavigate,
                    ),
                    beat.inlineExternalLink,
                  )}
                </p>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface StickyChapterProps {
  chapter: Chapter;
}

export default function StickyChapter({ chapter }: StickyChapterProps) {
  return (
    <section
      id={chapter.id}
      style={{ position: "relative" }}
    >
      {/* ── Sticky background ── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        {chapter.image && (
          <img
            src={chapter.image}
            alt={chapter.imageAlt ?? ""}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "grayscale(8%)",
            }}
          />
        )}
        {/* Dark overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `rgba(8,6,4,${chapter.overlayOpacity ?? 0.55})`,
          }}
        />
        {/* Chapter label — top left */}
        {chapter.chapterLabel && (
          <div
            style={{
              position: "absolute",
              top: "5rem",
              left: 0,
              zIndex: 1,
              paddingLeft: "clamp(1.5rem, 6vw, 5rem)",
              paddingRight: "clamp(3rem, 10vw, 8rem)",
              paddingTop: "0.55rem",
              paddingBottom: "0.55rem",
              background:
                "linear-gradient(to right, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0.0) 100%)",
            }}
          >
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72rem",
                fontWeight: 500,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(238, 232, 220, 0.92)",
                textShadow: "0 1px 3px rgba(0,0,0,0.4)",
              }}
            >
              {chapter.chapterLabel}
            </p>
          </div>
        )}
        {/* Image credit — bottom right */}
        {chapter.imageCredit && (
          <div
            style={{
              position: "absolute",
              bottom: 0,
              right: 0,
              zIndex: 1,
              paddingRight: "1.2rem",
              paddingLeft: "clamp(3rem, 10vw, 8rem)",
              paddingTop: "0.6rem",
              paddingBottom: "0.9rem",
              background:
                "linear-gradient(to left, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0.0) 100%)",
              textAlign: "right",
            }}
          >
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72rem",
                color: "rgba(230, 224, 212, 0.85)",
                textShadow: "0 1px 2px rgba(0,0,0,0.35)",
                maxWidth: "360px",
                marginLeft: "auto",
              }}
            >
              {chapter.imageCredit}
            </p>
          </div>
        )}
      </div>

      {/* ── Scrolling text column (overlaps sticky background) ── */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          marginTop: "-100vh",
        }}
      >
        {/* Initial spacer — first beat appears as user starts scrolling */}
        <div style={{ height: "100vh" }} />

        {chapter.beats.map((beat) => (
          <DarkBeat key={beat.id} beat={beat} chapterId={chapter.id} />
        ))}

        {/* Exit spacer — image visible briefly at end of chapter */}
        <div style={{ height: "40vh" }} />
      </div>
    </section>
  );
}
