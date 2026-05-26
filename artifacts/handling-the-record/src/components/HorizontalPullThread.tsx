import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { pullThreads, type PullThreadPanel } from "../data/pullThreads";
import { saveMainThreadPosition } from "../lib/scrollRestore";

const MOBILE_BREAKPOINT = 820;

interface Props {
  slug: string;
}

export default function HorizontalPullThread({ slug }: Props) {
  const module = pullThreads[slug];
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window === "undefined"
      ? false
      : window.innerWidth <= MOBILE_BREAKPOINT,
  );

  useEffect(() => {
    const onResize = () =>
      setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    let rafId = 0;
    let pending = false;
    const update = () => {
      pending = false;
      const rect = wrapper.getBoundingClientRect();
      const vh = window.innerHeight;
      const sectionHeight = wrapper.offsetHeight;
      const scrolledIntoSection = -rect.top;
      const maxScroll = sectionHeight - vh;
      const raw = scrolledIntoSection / Math.max(1, maxScroll);
      const progress = Math.max(0, Math.min(1, raw));
      const trackWidth = track.scrollWidth;
      const translate = progress * Math.max(0, trackWidth - window.innerWidth);
      track.style.transform = `translate3d(-${translate}px, 0, 0)`;
    };
    const onScroll = () => {
      if (pending) return;
      pending = true;
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [isMobile, module]);

  if (!module) return null;

  if (isMobile) {
    return (
      <section
        id={`pull-${slug}`}
        style={{
          background: "hsl(30 8% 10%)",
          borderTop: "1px solid hsl(30 10% 22%)",
          borderBottom: "1px solid hsl(30 10% 22%)",
        }}
      >
        {module.panels.map((panel) => (
          <div
            key={panel.id}
            style={{
              minHeight: "85svh",
              padding: "clamp(2.4rem, 7vw, 4rem) clamp(1.4rem, 5vw, 3rem)",
              display: "flex",
              alignItems: "center",
              borderBottom: "1px solid hsl(30 10% 18%)",
            }}
          >
            <PanelBody panel={panel} slug={slug} />
          </div>
        ))}
      </section>
    );
  }

  const wrapperHeight = `${module.panels.length * 100}vh`;

  return (
    <section
      ref={wrapperRef}
      id={`pull-${slug}`}
      style={{
        position: "relative",
        height: wrapperHeight,
        background: "hsl(30 8% 10%)",
      }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          width: "100%",
          overflow: "hidden",
          borderTop: "1px solid hsl(30 10% 22%)",
          borderBottom: "1px solid hsl(30 10% 22%)",
        }}
      >
        <div
          ref={trackRef}
          style={{
            display: "flex",
            height: "100%",
            width: `${module.panels.length * 100}vw`,
            willChange: "transform",
          }}
        >
          {module.panels.map((panel) => (
            <div
              key={panel.id}
              style={{
                width: "100vw",
                height: "100%",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "clamp(2rem, 5vw, 5rem)",
              }}
            >
              <PanelBody panel={panel} slug={slug} />
            </div>
          ))}
        </div>

        {/* Side-drift cue, top-left of the pinned area */}
        <div
          style={{
            position: "absolute",
            top: "1.4rem",
            left: "1.6rem",
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.72rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "hsl(40 30% 80%)",
            opacity: 0.7,
          }}
        >
          {module.eyebrow} ↦
        </div>
      </div>
    </section>
  );
}

function PanelBody({ panel, slug }: { panel: PullThreadPanel; slug: string }) {
  const module = pullThreads[slug];
  if (!module) return null;

  if (panel.kind === "intro") {
    return <IntroPanel module={module} />;
  }
  if (panel.kind === "outro") {
    return <OutroPanel slug={slug} module={module} />;
  }
  return <BeatPanel panel={panel} />;
}

function IntroPanel({
  module,
}: {
  module: (typeof pullThreads)[string];
}) {
  return (
    <div style={{ maxWidth: "760px" }}>
      <p
        style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "0.72rem",
          letterSpacing: "0.32em",
          textTransform: "uppercase",
          color: "hsl(0 60% 62%)",
          marginBottom: "1.4rem",
        }}
      >
        {module.eyebrow}
      </p>
      <h2
        style={{
          fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
          fontSize: "clamp(2.2rem, 5vw, 4rem)",
          fontWeight: 300,
          lineHeight: 1.08,
          letterSpacing: "-0.015em",
          color: "hsl(40 30% 94%)",
          margin: "0 0 1.4rem",
        }}
      >
        {module.title}
      </h2>
      <p
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(1.0625rem, 1.4vw, 1.2rem)",
          lineHeight: 1.7,
          color: "hsl(40 25% 82%)",
          margin: 0,
          maxWidth: "640px",
        }}
      >
        {module.summary}
      </p>
      <p
        style={{
          marginTop: "2.4rem",
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "0.72rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "hsl(40 20% 60%)",
        }}
      >
        Scroll to drift sideways →
      </p>
    </div>
  );
}

function BeatPanel({ panel }: { panel: PullThreadPanel }) {
  if (panel.image) {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(320px, 1fr) minmax(320px, 1fr)",
          gap: "clamp(2rem, 4vw, 4rem)",
          alignItems: "center",
          maxWidth: "1280px",
          width: "100%",
        }}
      >
        <figure style={{ margin: 0 }}>
          <div
            style={{
              width: "100%",
              aspectRatio: "4 / 3",
              background: `url('${panel.image}') center/${panel.imageFit ?? "cover"} no-repeat hsl(30 8% 14%)`,
              filter:
                panel.imageFit === "contain" ? "none" : "grayscale(20%)",
            }}
            role="img"
            aria-label={panel.imageAlt ?? ""}
          />
          {panel.caption && (
            <figcaption
              style={{
                marginTop: "0.6rem",
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72rem",
                letterSpacing: "0.08em",
                color: "hsl(40 20% 65%)",
              }}
            >
              {panel.caption}
            </figcaption>
          )}
        </figure>
        <BeatText panel={panel} />
      </div>
    );
  }
  return (
    <div style={{ maxWidth: "680px" }}>
      <BeatText panel={panel} />
    </div>
  );
}

function BeatText({ panel }: { panel: PullThreadPanel }) {
  return (
    <div>
      {panel.eyebrow && (
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.72rem",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "hsl(0 55% 60%)",
            marginBottom: "1rem",
          }}
        >
          {panel.eyebrow}
        </p>
      )}
      {panel.title && (
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
            fontSize: "clamp(1.7rem, 3vw, 2.4rem)",
            fontWeight: 300,
            lineHeight: 1.12,
            letterSpacing: "-0.01em",
            color: "hsl(40 30% 94%)",
            margin: "0 0 1.1rem",
          }}
        >
          {panel.title}
        </h3>
      )}
      {panel.body && (
        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(1.0625rem, 1.3vw, 1.2rem)",
            lineHeight: 1.7,
            color: "hsl(40 22% 80%)",
            margin: 0,
          }}
        >
          {panel.body}
        </p>
      )}
    </div>
  );
}

function OutroPanel({
  slug,
  module,
}: {
  slug: string;
  module: (typeof pullThreads)[string];
}) {
  const [, navigate] = useLocation();
  const handleEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    saveMainThreadPosition(`pull-${slug}`, `${slug}-outro`);
    navigate(`/subthreads/${slug}`);
  };

  return (
    <div style={{ maxWidth: "640px", textAlign: "center" }}>
      <p
        style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "0.72rem",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "hsl(40 22% 65%)",
          marginBottom: "1.4rem",
        }}
      >
        Continue on the full page
      </p>
      <h3
        style={{
          fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
          fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
          fontWeight: 300,
          fontStyle: "italic",
          lineHeight: 1.18,
          color: "hsl(40 30% 94%)",
          margin: "0 0 2rem",
        }}
      >
        Read {module.title} in full
      </h3>
      <a
        href={`/subthreads/${slug}`}
        onClick={handleEnter}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "0.72rem",
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "hsl(40 30% 94%)",
          textDecoration: "none",
          borderBottom: "1px solid hsl(40 25% 85%)",
          paddingBottom: "0.25rem",
          cursor: "pointer",
          marginBottom: "3rem",
        }}
      >
        Enter subthread
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path
            d="M2 6h8M6 2l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
      <div
        style={{
          marginTop: "1rem",
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "0.72rem",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "hsl(40 18% 55%)",
        }}
      >
        ↓ Continue main thread
      </div>
    </div>
  );
}
