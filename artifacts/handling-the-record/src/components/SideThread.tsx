import { useRef, useState, useEffect, useCallback } from "react";
import type { SideThread as SideThreadType, ThreadSlide } from "../data/sideThreads";

function Panel({ slide, index }: { slide: ThreadSlide; index: number }) {
  const isQuote = slide.type === "quote";

  if (isQuote) {
    return (
      <div
        style={{
          minWidth: "100vw",
          height: "100%",
          scrollSnapAlign: "start",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 clamp(2rem, 8vw, 8rem)",
          borderLeft: index > 0 ? "1px solid rgba(255,255,255,0.06)" : "none",
        }}
      >
        <div style={{ maxWidth: "680px" }}>
          <blockquote
            style={{
              fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
              fontSize: "clamp(1.8rem, 4vw, 4rem)",
              fontWeight: 300,
              fontStyle: "italic",
              lineHeight: 1.15,
              letterSpacing: "-0.015em",
              color: "#e8e0d0",
              marginBottom: "1.5rem",
            }}
          >
            &ldquo;{slide.text}&rdquo;
          </blockquote>
          {slide.caption && (
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.68rem",
                color: "rgba(200, 192, 178, 0.55)",
                letterSpacing: "0.04em",
              }}
            >
              — {slide.caption}
            </p>
          )}
          {slide.uncertaintyNote && (
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.65rem",
                color: "hsl(35 55% 45%)",
                fontStyle: "italic",
                marginTop: "0.5rem",
              }}
            >
              {slide.uncertaintyNote}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minWidth: "100vw",
        height: "100%",
        scrollSnapAlign: "start",
        display: "flex",
        alignItems: "center",
        padding: "0 clamp(2rem, 8vw, 8rem)",
        borderLeft: index > 0 ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <div style={{ maxWidth: "640px", display: "flex", flexDirection: "column", gap: "1.2rem" }}>
        {slide.date && (
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "hsl(0 40% 55%)",
            }}
          >
            {slide.date}
          </p>
        )}
        {slide.title && (
          <h4
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(1.1rem, 2.5vw, 1.7rem)",
              fontWeight: 400,
              lineHeight: 1.25,
              color: "#e8e0d0",
            }}
          >
            {slide.title}
          </h4>
        )}
        {slide.caption && (
          <p
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(0.88rem, 1.4vw, 1.05rem)",
              lineHeight: 1.78,
              color: "rgba(200, 192, 178, 0.75)",
              whiteSpace: "pre-line",
            }}
          >
            {slide.caption}
          </p>
        )}
        {slide.institution && (
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.65rem",
              color: "rgba(200, 192, 178, 0.45)",
              letterSpacing: "0.03em",
              fontStyle: "italic",
            }}
          >
            {slide.institution}
          </p>
        )}
        {slide.uncertaintyNote && (
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.67rem",
              color: "hsl(35 55% 45%)",
              fontStyle: "italic",
              borderLeft: "1px solid hsl(35 55% 45%)",
              paddingLeft: "0.7rem",
            }}
          >
            {slide.uncertaintyNote}
          </p>
        )}
      </div>
    </div>
  );
}

export default function SideThread({ thread }: { thread: SideThreadType }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [panelIndex, setPanelIndex] = useState(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startScrollLeft = useRef(0);

  const totalPanels = thread.slides.length;

  const atEnd = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return true;
    return el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
  }, []);

  const updateIndex = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    setPanelIndex(Math.max(0, Math.min(idx, totalPanels - 1)));
  }, [totalPanels]);

  // Drag to scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      startX.current = e.clientX;
      startScrollLeft.current = el.scrollLeft;
      el.style.cursor = "grabbing";
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      el.scrollLeft = startScrollLeft.current + (startX.current - e.clientX);
    };
    const onMouseUp = () => {
      isDragging.current = false;
      el.style.cursor = "grab";
    };
    const onTouchStart = (e: TouchEvent) => {
      startX.current = e.touches[0].clientX;
      startScrollLeft.current = el.scrollLeft;
    };
    const onTouchMove = (e: TouchEvent) => {
      el.scrollLeft = startScrollLeft.current + (startX.current - e.touches[0].clientX);
    };

    el.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });

    return () => {
      el.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  // Vertical wheel → horizontal pan while thread has room
  useEffect(() => {
    const section = sectionRef.current;
    const el = scrollRef.current;
    if (!section || !el) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      const scrollingForward = e.deltaY > 0;
      const scrollingBack = e.deltaY < 0;
      const atStart = el.scrollLeft <= 4;

      if (scrollingForward && !atEnd()) {
        e.preventDefault();
        e.stopPropagation();
        el.scrollLeft += e.deltaY * 1.4;
        updateIndex();
      } else if (scrollingBack && !atStart) {
        e.preventDefault();
        e.stopPropagation();
        el.scrollLeft += e.deltaY * 1.4;
        updateIndex();
      }
    };

    section.addEventListener("wheel", onWheel, { passive: false });
    return () => section.removeEventListener("wheel", onWheel);
  }, [atEnd, updateIndex]);

  return (
    <div
      ref={sectionRef}
      id={`thread-${thread.id}`}
      style={{
        height: "100svh",
        scrollSnapAlign: "start",
        scrollSnapStop: "always",
        overflow: "hidden",
        background: "hsl(30 6% 10%)",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* Thread header */}
      <div
        style={{
          padding: "clamp(2.5rem, 4svh, 3.5rem) clamp(2rem, 8vw, 8rem) 0",
          flexShrink: 0,
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          paddingBottom: "clamp(1rem, 2svh, 1.5rem)",
        }}
      >
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.58rem",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "hsl(0 45% 50%)",
            marginBottom: "0.5rem",
          }}
        >
          Pull this thread — {thread.label}
        </p>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "2rem" }}>
          <h3
            style={{
              fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
              fontSize: "clamp(1.4rem, 3.5vw, 2.8rem)",
              fontWeight: 300,
              color: "#e8e0d0",
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
            }}
          >
            {thread.title}
          </h3>
          {/* Panel counter */}
          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.6rem",
              color: "rgba(200, 192, 178, 0.38)",
              letterSpacing: "0.12em",
              flexShrink: 0,
            }}
          >
            {panelIndex + 1} / {totalPanels}
          </p>
        </div>
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.78rem",
            color: "rgba(200, 192, 178, 0.5)",
            lineHeight: 1.55,
            marginTop: "0.4rem",
            maxWidth: "560px",
          }}
        >
          {thread.description}
        </p>
      </div>

      {/* Horizontal panel strip */}
      <div
        ref={scrollRef}
        onScroll={updateIndex}
        style={{
          flex: 1,
          display: "flex",
          overflowX: "scroll",
          overflowY: "hidden",
          scrollSnapType: "x mandatory",
          cursor: "grab",
          scrollbarWidth: "none",
        }}
      >
        {thread.slides.map((slide, i) => (
          <Panel key={slide.id} slide={slide} index={i} />
        ))}
      </div>

      {/* Footer cue */}
      <div
        style={{
          padding: "0.8rem clamp(2rem, 8vw, 8rem)",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        {/* Dot indicators */}
        <div style={{ display: "flex", gap: "5px" }}>
          {thread.slides.map((_, i) => (
            <div
              key={i}
              style={{
                width: "4px",
                height: "4px",
                borderRadius: "50%",
                background: i === panelIndex ? "rgba(216, 209, 196, 0.55)" : "rgba(216, 209, 196, 0.15)",
                transition: "background 0.3s",
              }}
            />
          ))}
        </div>
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.58rem",
            color: "rgba(200, 192, 178, 0.3)",
            letterSpacing: "0.1em",
          }}
        >
          {atEnd() ? "scroll to continue ↓" : "drag or scroll to explore →"}
        </p>
      </div>
    </div>
  );
}
