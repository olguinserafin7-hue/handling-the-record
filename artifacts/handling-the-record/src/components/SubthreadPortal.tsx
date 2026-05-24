import { useLocation } from "wouter";
import type { Subthread } from "../data/subthreads";
import { saveMainThreadPosition } from "../lib/scrollRestore";

interface SubthreadPortalProps {
  slug: string;
  subthread: Subthread;
}

export default function SubthreadPortal({ slug, subthread }: SubthreadPortalProps) {
  const [, navigate] = useLocation();

  const handleEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    saveMainThreadPosition(`portal-${slug}`);
    navigate(`/subthreads/${slug}`);
  };

  return (
    <div
      id={`portal-${slug}`}
      style={{
        background: "hsl(40 30% 94%)",
        position: "relative",
        zIndex: 2,
      }}
    >
      {/* Top rule */}
      <div
        style={{
          height: "1px",
          background: "hsl(30 10% 78%)",
        }}
      />

      <div
        style={{
          maxWidth: "880px",
          margin: "0 auto",
          padding: "clamp(2.5rem, 5svh, 4rem) clamp(1.5rem, 5vw, 3rem)",
          display: "flex",
          gap: "clamp(2rem, 4vw, 4rem)",
          alignItems: "flex-start",
        }}
      >
        {/* Thumbnail */}
        {subthread.portalImage && (
          <div
            style={{
              flexShrink: 0,
              width: "clamp(80px, 12vw, 140px)",
              aspectRatio: "2/3",
              backgroundImage: `url('${subthread.portalImage}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "grayscale(20%)",
            }}
          />
        )}

        {/* Text */}
        <div style={{ flex: 1 }}>
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.56rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "hsl(0 55% 42%)",
              marginBottom: "0.6rem",
            }}
          >
            Pull this thread
          </p>

          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.55rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "hsl(30 10% 55%)",
              marginBottom: "0.8rem",
            }}
          >
            {subthread.threadLabel}
          </p>

          <h3
            style={{
              fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
              fontSize: "clamp(1.5rem, 3.2vw, 2.8rem)",
              fontWeight: 300,
              lineHeight: 1.08,
              letterSpacing: "-0.015em",
              color: "hsl(30 10% 12%)",
              marginBottom: "0.8rem",
            }}
          >
            {subthread.title}
          </h3>

          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(0.9rem, 1.4vw, 1.05rem)",
              color: "hsl(30 10% 38%)",
              lineHeight: 1.72,
              maxWidth: "480px",
              marginBottom: "1.5rem",
            }}
          >
            {subthread.summary}
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "2rem",
              flexWrap: "wrap",
            }}
          >
            <a
              href={`/subthreads/${slug}`}
              onClick={handleEnter}
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.65rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "hsl(30 10% 14%)",
                textDecoration: "none",
                borderBottom: "1px solid hsl(30 10% 35%)",
                paddingBottom: "0.15rem",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
              }}
            >
              Enter subthread
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>

            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.58rem",
                color: "hsl(30 10% 58%)",
                letterSpacing: "0.05em",
              }}
            >
              Continue scrolling ↓
            </p>
          </div>
        </div>
      </div>

      {/* Bottom rule */}
      <div
        style={{
          height: "1px",
          background: "hsl(30 10% 78%)",
        }}
      />
    </div>
  );
}
