import { useLocation } from "wouter";
import type {
  Chapter,
  TextBeat,
  ArchiveStatus,
  InlineThreadLink,
} from "../data/chapters";
import { saveMainThreadPosition } from "../lib/scrollRestore";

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

const ARCHIVE_BADGE: Record<ArchiveStatus, { label: string; color: string }> = {
  ghost:        { label: "[Ghost]",         color: "hsl(0 40% 48%)" },
  confirmed:    { label: "[Confirmed]",     color: "hsl(140 32% 42%)" },
  partial:      { label: "[Partial Trace]", color: "hsl(35 55% 45%)" },
  "field-note": { label: "[Field Note]",   color: "hsl(210 28% 52%)" },
};

function LightBeat({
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
  const colStyle: React.CSSProperties = {
    maxWidth: "680px",
    width: "100%",
    margin: "0 auto",
    padding: "0 clamp(1.5rem, 5vw, 3rem)",
  };

  const beatWrap: React.CSSProperties = {
    minHeight: "60vh",
    display: "flex",
    alignItems: "center",
    justifyContent:
      beat.align === "center" ? "center" : "flex-start",
  };

  if (beat.type === "quote") {
    return (
      <div style={beatWrap}>
        <div style={{ ...colStyle, textAlign: beat.align === "center" ? "center" : "left" }}>
          {beat.label && (
            <p
              className="eyebrow"
              style={{ color: "hsl(0 55% 42%)", marginBottom: "1.2rem" }}
            >
              {beat.label}
            </p>
          )}
          <h2
            className="story-beat"
            style={{
              color: "hsl(30 10% 12%)",
              whiteSpace: "pre-line",
            }}
          >
            {beat.headline}
          </h2>
        </div>
      </div>
    );
  }

  if (beat.type === "archive") {
    return (
      <div style={beatWrap}>
        <div style={colStyle}>
          <div
            style={{
              borderLeft: "2px solid hsl(0 55% 42%)",
              paddingLeft: "1.2rem",
            }}
          >
            {beat.archiveStatus && (
              <p
                className="eyebrow"
                style={{
                  color: ARCHIVE_BADGE[beat.archiveStatus].color,
                  fontStyle: "italic",
                  letterSpacing: "0.12em",
                  marginBottom: "0.5rem",
                }}
              >
                {ARCHIVE_BADGE[beat.archiveStatus].label}
              </p>
            )}
            <p
              className="body-copy"
              style={{ color: "hsl(30 10% 30%)", fontStyle: "italic" }}
            >
              {beat.archiveNote}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (beat.type === "researcher" && beat.researcherName) {
    return (
      <div style={beatWrap}>
        <div style={colStyle}>
          <p
            className="eyebrow"
            style={{ color: "hsl(0 55% 42%)", marginBottom: "0.7rem" }}
          >
            Researcher reflection
          </p>
          <div
            style={{
              background: "hsl(40 20% 89%)",
              borderLeft: "1px solid hsl(30 10% 72%)",
              padding: "1.4rem 1.8rem",
            }}
          >
            {beat.body?.split("\n\n").map((para, i) => (
              <p
                key={i}
                className="body-copy"
                style={{
                  color: "hsl(30 10% 25%)",
                  fontStyle: "italic",
                  marginTop: i > 0 ? "1.25em" : 0,
                }}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Default: text
  return (
    <div style={beatWrap}>
      <div style={colStyle}>
        {beat.label && (
          <p
            className="eyebrow"
            style={{ color: "hsl(0 55% 42%)", marginBottom: "1rem" }}
          >
            {beat.label}
          </p>
        )}
        {beat.headline && (
          <h2
            className="chapter-title"
            style={{ color: "hsl(30 10% 12%)", marginBottom: "1.4rem" }}
          >
            {beat.headline}
          </h2>
        )}
        {beat.body && (
          <div>
            {beat.body.split("\n\n").map((para, pi) => (
              <p
                key={pi}
                className={
                  beat.editorial
                    ? "story-beat"
                    : beat.inlineThreadLink
                    ? "linked-story-beat"
                    : "body-copy"
                }
                style={{
                  color: "hsl(30 10% 15%)",
                  marginTop: pi > 0 ? "1.25em" : 0,
                }}
              >
                {para.split("\n").map((line, li, arr) => (
                  <span key={li}>
                    {renderBodyWithInlineLink(
                      line,
                      beat.inlineThreadLink,
                      handleInlineNavigate,
                    )}
                    {li < arr.length - 1 && <br />}
                  </span>
                ))}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface LightChapterProps {
  chapter: Chapter;
}

export default function LightChapter({ chapter }: LightChapterProps) {
  return (
    <section
      id={chapter.id}
      style={{
        background: "hsl(40 30% 94%)",
        position: "relative",
      }}
    >
      {/* Chapter label — top */}
      {chapter.chapterLabel && (
        <div
          style={{
            maxWidth: "680px",
            margin: "0 auto",
            padding: "clamp(3rem, 6svh, 5rem) clamp(1.5rem, 5vw, 3rem) 0",
          }}
        >
          <p className="eyebrow" style={{ color: "hsl(30 10% 60%)" }}>
            {chapter.chapterLabel}
          </p>
        </div>
      )}

      {/* Beats */}
      {chapter.beats.map((beat) => (
        <LightBeat key={beat.id} beat={beat} chapterId={chapter.id} />
      ))}

      {/* Bottom margin */}
      <div style={{ height: "clamp(2rem, 5svh, 4rem)" }} />
    </section>
  );
}
