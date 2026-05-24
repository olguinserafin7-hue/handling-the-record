import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { spinePanels, type SpinePanel } from "../data/panels";
import { subthreads } from "../data/subthreads";

const subthreadMap = Object.fromEntries(subthreads.map((s) => [s.slug, s]));

const MOBILE_BREAKPOINT = 820;

export default function HorizontalMainSpine() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window === "undefined"
      ? false
      : window.innerWidth <= MOBILE_BREAKPOINT,
  );
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onResize = () =>
      setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Desktop: translate the horizontal track based on vertical scroll of the wrapper.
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

      const idx = Math.min(
        spinePanels.length - 1,
        Math.round(progress * (spinePanels.length - 1)),
      );
      setActiveIndex(idx);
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
  }, [isMobile]);

  if (isMobile) {
    return (
      <section style={{ background: "hsl(40 30% 94%)" }}>
        {spinePanels.map((panel) => (
          <div
            key={panel.id}
            id={`panel-${panel.id}`}
            style={{
              minHeight: "100svh",
              borderBottom: "1px solid hsl(30 10% 80%)",
            }}
          >
            <Panel panel={panel} />
          </div>
        ))}
      </section>
    );
  }

  // Desktop horizontal spine
  const wrapperHeight = `${spinePanels.length * 100}vh`;

  return (
    <section
      ref={wrapperRef}
      id="horizontal-spine"
      style={{
        position: "relative",
        height: wrapperHeight,
        background: "hsl(30 8% 8%)",
      }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          width: "100vw",
          overflow: "hidden",
        }}
      >
        {/* Progress rail */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "2px",
            background: "hsl(30 10% 20%)",
            zIndex: 5,
          }}
        >
          <div
            style={{
              height: "100%",
              background: "hsl(40 30% 88%)",
              width: `${((activeIndex + 1) / spinePanels.length) * 100}%`,
              transition: "width 0.4s ease",
            }}
          />
        </div>

        {/* Panel counter */}
        <div
          style={{
            position: "absolute",
            top: "1.4rem",
            right: "1.6rem",
            zIndex: 5,
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.6rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "hsl(40 30% 88%)",
            mixBlendMode: "difference",
          }}
        >
          {String(activeIndex + 1).padStart(2, "0")} / {String(spinePanels.length).padStart(2, "0")}
        </div>

        <div
          ref={trackRef}
          style={{
            display: "flex",
            height: "100%",
            width: `${spinePanels.length * 100}vw`,
            willChange: "transform",
          }}
        >
          {spinePanels.map((panel) => (
            <div
              key={panel.id}
              style={{
                width: "100vw",
                height: "100%",
                flexShrink: 0,
              }}
            >
              <Panel panel={panel} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Panel({ panel }: { panel: SpinePanel }) {
  switch (panel.layout) {
    case "full-image":
      return <FullImagePanel panel={panel} />;
    case "image-left-text-right":
      return <SplitPanel panel={panel} />;
    case "black-monoline":
      return <BlackMonolinePanel panel={panel} />;
    case "archival-cluster":
      return <ClusterPanel panel={panel} />;
  }
}

function FullImagePanel({ panel }: { panel: SpinePanel }) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        background: `url('${panel.image}') center/cover no-repeat hsl(30 8% 8%)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `rgba(20, 16, 12, ${panel.overlayOpacity ?? 0.5})`,
        }}
      />
      <PanelInner panel={panel} tone="dark" align="center" />
      {panel.imageCredit && (
        <Credit text={panel.imageCredit} tone="dark" />
      )}
    </div>
  );
}

function SplitPanel({ panel }: { panel: SpinePanel }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        width: "100%",
        height: "100%",
        background: "hsl(40 30% 94%)",
      }}
    >
      <div
        style={{
          background: `url('${panel.image}') center/cover no-repeat hsl(30 8% 8%)`,
          position: "relative",
        }}
      >
        {panel.imageCredit && <Credit text={panel.imageCredit} tone="dark" />}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "clamp(2rem, 5vw, 5rem)",
        }}
      >
        <PanelInner panel={panel} tone="light" align="left" />
      </div>
    </div>
  );
}

function BlackMonolinePanel({ panel }: { panel: SpinePanel }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "hsl(30 8% 6%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(2rem, 5vw, 5rem)",
      }}
    >
      <PanelInner panel={panel} tone="dark" align="center" />
    </div>
  );
}

function ClusterPanel({ panel }: { panel: SpinePanel }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "hsl(40 28% 92%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(2rem, 5vw, 4rem)",
        gap: "clamp(1.2rem, 3vh, 2.4rem)",
      }}
    >
      <PanelHeader panel={panel} tone="light" align="center" />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${panel.cluster?.length ?? 3}, 1fr)`,
          gap: "clamp(0.8rem, 1.6vw, 1.6rem)",
          maxWidth: "1200px",
          width: "100%",
          alignItems: "end",
        }}
      >
        {panel.cluster?.map((img) => (
          <figure key={img.src} style={{ margin: 0 }}>
            <div
              style={{
                width: "100%",
                aspectRatio: "4 / 3",
                background: `url('${img.src}') center/cover no-repeat hsl(30 8% 16%)`,
                filter: "grayscale(15%)",
              }}
              role="img"
              aria-label={img.alt}
            />
            {img.caption && (
              <figcaption
                style={{
                  marginTop: "0.5rem",
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.6rem",
                  letterSpacing: "0.08em",
                  color: "hsl(30 10% 38%)",
                }}
              >
                {img.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
      <PanelLines panel={panel} tone="light" align="center" max="900px" />
      {panel.portalSlug && <InlinePortal slug={panel.portalSlug} tone="light" />}
    </div>
  );
}

function PanelHeader({
  panel,
  tone,
  align,
}: {
  panel: SpinePanel;
  tone: "light" | "dark";
  align: "left" | "center";
}) {
  const labelColor = tone === "dark" ? "hsl(40 30% 88%)" : "hsl(0 55% 42%)";
  const titleColor = tone === "dark" ? "hsl(40 30% 94%)" : "hsl(30 10% 14%)";
  return (
    <div style={{ textAlign: align }}>
      <p
        style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "0.62rem",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: labelColor,
          marginBottom: "0.9rem",
          opacity: 0.92,
        }}
      >
        {panel.number} — Main Thread
      </p>
      <h2
        style={{
          fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
          fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
          fontWeight: 300,
          fontStyle: "italic",
          lineHeight: 1.1,
          letterSpacing: "-0.01em",
          color: titleColor,
          margin: 0,
        }}
      >
        {panel.title}
      </h2>
    </div>
  );
}

function PanelLines({
  panel,
  tone,
  align,
  max = "880px",
}: {
  panel: SpinePanel;
  tone: "light" | "dark";
  align: "left" | "center";
  max?: string;
}) {
  const color = tone === "dark" ? "hsl(40 30% 96%)" : "hsl(30 10% 14%)";
  const shadow =
    tone === "dark"
      ? "0 2px 24px rgba(0,0,0,0.55), 0 0 1px rgba(0,0,0,0.6)"
      : "none";
  return (
    <div
      style={{
        maxWidth: max,
        textAlign: align,
        margin: align === "center" ? "0 auto" : undefined,
      }}
    >
      {panel.lines.map((line, i) => (
        <p
          key={i}
          style={{
            fontFamily: "'Playfair Display', 'EB Garamond', Georgia, serif",
            fontSize: "clamp(1.5rem, 3.4vw, 3rem)",
            fontWeight: 400,
            lineHeight: 1.18,
            letterSpacing: "-0.01em",
            color,
            textShadow: shadow,
            margin: i === 0 ? "0" : "0.4rem 0 0",
          }}
        >
          {line}
        </p>
      ))}
    </div>
  );
}

function PanelInner({
  panel,
  tone,
  align,
}: {
  panel: SpinePanel;
  tone: "light" | "dark";
  align: "left" | "center";
}) {
  return (
    <div
      style={{
        position: "relative",
        zIndex: 2,
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: align === "center" ? "center" : "flex-start",
        padding: "clamp(2rem, 6vw, 6rem)",
        gap: "clamp(1.4rem, 3vh, 2.2rem)",
      }}
    >
      <PanelHeader panel={panel} tone={tone} align={align} />
      <PanelLines panel={panel} tone={tone} align={align} />
      {panel.portalSlug && <InlinePortal slug={panel.portalSlug} tone={tone} />}
    </div>
  );
}

function Credit({ text, tone }: { text: string; tone: "light" | "dark" }) {
  const color = tone === "dark" ? "hsl(40 30% 88%)" : "hsl(30 10% 38%)";
  const shadow =
    tone === "dark" ? "0 1px 8px rgba(0,0,0,0.7)" : "none";
  return (
    <p
      style={{
        position: "absolute",
        bottom: "1rem",
        right: "1.2rem",
        fontFamily: "'IBM Plex Sans', sans-serif",
        fontSize: "0.58rem",
        letterSpacing: "0.06em",
        color,
        textShadow: shadow,
        opacity: 0.82,
        margin: 0,
        zIndex: 3,
        maxWidth: "60%",
        textAlign: "right",
      }}
    >
      {text}
    </p>
  );
}

function InlinePortal({
  slug,
  tone,
}: {
  slug: string;
  tone: "light" | "dark";
}) {
  const [, navigate] = useLocation();
  const subthread = subthreadMap[slug];
  if (!subthread) return null;

  const handleEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    sessionStorage.setItem("mainScrollY", String(window.scrollY));
    navigate(`/subthreads/${slug}`);
  };

  const labelColor = tone === "dark" ? "hsl(0 65% 68%)" : "hsl(0 55% 42%)";
  const titleColor = tone === "dark" ? "hsl(40 30% 94%)" : "hsl(30 10% 14%)";
  const summaryColor = tone === "dark" ? "hsl(40 25% 80%)" : "hsl(30 10% 38%)";
  const linkColor = tone === "dark" ? "hsl(40 30% 94%)" : "hsl(30 10% 14%)";
  const rule = tone === "dark" ? "hsl(40 30% 94%)" : "hsl(30 10% 35%)";
  const shadow =
    tone === "dark" ? "0 1px 10px rgba(0,0,0,0.55)" : "none";

  return (
    <div
      style={{
        maxWidth: "520px",
        borderTop: `1px solid ${tone === "dark" ? "rgba(255,240,220,0.25)" : "hsl(30 10% 78%)"}`,
        paddingTop: "1rem",
        textShadow: shadow,
      }}
    >
      <p
        style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "0.56rem",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: labelColor,
          margin: "0 0 0.5rem",
        }}
      >
        Pull this thread
      </p>
      <h3
        style={{
          fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
          fontSize: "clamp(1.1rem, 1.8vw, 1.5rem)",
          fontWeight: 400,
          lineHeight: 1.15,
          color: titleColor,
          margin: "0 0 0.45rem",
        }}
      >
        {subthread.title}
      </h3>
      <p
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "0.88rem",
          lineHeight: 1.55,
          color: summaryColor,
          margin: "0 0 0.9rem",
        }}
      >
        {subthread.summary}
      </p>
      <a
        href={`/subthreads/${slug}`}
        onClick={handleEnter}
        style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "0.62rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: linkColor,
          textDecoration: "none",
          borderBottom: `1px solid ${rule}`,
          paddingBottom: "0.15rem",
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          gap: "0.4rem",
        }}
      >
        Enter subthread
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
          <path
            d="M2 6h8M6 2l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </div>
  );
}
