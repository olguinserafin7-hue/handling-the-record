import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import type { SideThread as SideThreadType, ThreadSlide } from "../data/sideThreads";
import ImagePlaceholder from "./ImagePlaceholder";

function SlideCard({ slide }: { slide: ThreadSlide }) {
  return (
    <div
      className="flex-shrink-0 h-full border border-border flex flex-col justify-between"
      style={{
        width: "clamp(300px, 38vw, 440px)",
        padding: "2rem",
        background: "hsl(40 25% 93%)",
      }}
    >
      {slide.type === "quote" ? (
        <div className="flex flex-col justify-center h-full">
          <p
            className="mb-4"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(1rem, 2.2vw, 1.25rem)",
              lineHeight: 1.55,
              color: "hsl(30 10% 18%)",
              fontStyle: "italic",
            }}
          >
            &ldquo;{slide.text}&rdquo;
          </p>
          {slide.caption && (
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72rem",
                color: "hsl(30 10% 52%)",
                letterSpacing: "0.04em",
              }}
            >
              — {slide.caption}
            </p>
          )}
          {slide.uncertaintyNote && (
            <p
              className="mt-2 italic"
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.68rem",
                color: "hsl(0 55% 42%)",
              }}
            >
              {slide.uncertaintyNote}
            </p>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-4 h-full">
          <div>
            {slide.date && (
              <p
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.62rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "hsl(0 55% 42%)",
                  marginBottom: "0.4rem",
                }}
              >
                {slide.date}
              </p>
            )}
            {slide.title && (
              <h4
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "1.05rem",
                  lineHeight: 1.3,
                  color: "hsl(30 10% 15%)",
                  fontWeight: 500,
                }}
              >
                {slide.title}
              </h4>
            )}
          </div>

          {slide.type === "image" && slide.imagePath && (
            <ImagePlaceholder imagePath={slide.imagePath} className="my-0" />
          )}

          <div className="flex-1 flex flex-col justify-end gap-2">
            {slide.caption && (
              <p
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.77rem",
                  color: "hsl(30 10% 35%)",
                  lineHeight: 1.6,
                }}
              >
                {slide.caption}
              </p>
            )}
            {slide.institution && (
              <p
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.68rem",
                  color: "hsl(30 10% 52%)",
                  letterSpacing: "0.03em",
                  fontStyle: "italic",
                }}
              >
                {slide.institution}
              </p>
            )}
            {slide.uncertaintyNote && (
              <p
                className="italic"
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.68rem",
                  color: "hsl(0 55% 42%)",
                }}
              >
                {slide.uncertaintyNote}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

interface SideThreadProps {
  thread: SideThreadType;
}

export default function SideThread({ thread }: SideThreadProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-5% 0px" });
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startScrollLeft = useRef(0);

  const atEnd = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return true;
    return el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
  }, []);

  const updateArrows = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
  }, []);

  const scrollBack = () => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    // --- Drag to scroll ---
    const onMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      startX.current = e.clientX;
      startScrollLeft.current = el.scrollLeft;
      el.style.cursor = "grabbing";
      el.style.userSelect = "none";
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      el.scrollLeft = startScrollLeft.current + (startX.current - e.clientX);
      updateArrows();
    };
    const onMouseUp = () => {
      if (!isDragging.current) return;
      isDragging.current = false;
      el.style.cursor = "grab";
      el.style.userSelect = "";
    };

    // --- Touch drag ---
    const onTouchStart = (e: TouchEvent) => {
      startX.current = e.touches[0].clientX;
      startScrollLeft.current = el.scrollLeft;
    };
    const onTouchMove = (e: TouchEvent) => {
      el.scrollLeft = startScrollLeft.current + (startX.current - e.touches[0].clientX);
      updateArrows();
    };

    el.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });

    updateArrows();

    return () => {
      el.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
    };
  }, [updateArrows]);

  // --- Wheel: convert vertical scroll → horizontal while thread has room ---
  useEffect(() => {
    const section = sectionRef.current;
    const el = scrollRef.current;
    if (!section || !el) return;

    const onWheel = (e: WheelEvent) => {
      // Only intercept vertical wheel movement
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;

      const scrollingForward = e.deltaY > 0;
      const scrollingBack = e.deltaY < 0;
      const atStart = el.scrollLeft <= 4;

      if (scrollingForward && !atEnd()) {
        // Still content ahead — pan right
        e.preventDefault();
        e.stopPropagation();
        el.scrollLeft += e.deltaY * 1.4;
        updateArrows();
      } else if (scrollingBack && !atStart) {
        // Still content behind — pan left
        e.preventDefault();
        e.stopPropagation();
        el.scrollLeft += e.deltaY * 1.4;
        updateArrows();
      }
      // At the appropriate edge — let the event propagate for normal page scroll
    };

    section.addEventListener("wheel", onWheel, { passive: false });
    return () => section.removeEventListener("wheel", onWheel);
  }, [atEnd, updateArrows]);

  return (
    <motion.div
      ref={sectionRef}
      id="threads"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="w-full py-12"
      style={{ background: "hsl(40 22% 91%)" }}
    >
      {/* Thread header */}
      <div className="max-w-[680px] mx-auto px-6 md:px-0 mb-8">
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.62rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "hsl(0 55% 42%)",
            marginBottom: "0.5rem",
          }}
        >
          {thread.label} — SIDE THREAD
        </p>
        <h3
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(1.2rem, 3vw, 1.65rem)",
            color: "hsl(30 10% 15%)",
            fontWeight: 400,
            lineHeight: 1.25,
          }}
        >
          {thread.title}
        </h3>
        <p
          className="mt-2"
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.82rem",
            color: "hsl(30 10% 45%)",
            lineHeight: 1.55,
          }}
        >
          {thread.description}
        </p>

        <p
          className="mt-3"
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.65rem",
            color: "hsl(30 10% 55%)",
            letterSpacing: "0.08em",
          }}
        >
          scroll to follow this thread
        </p>
      </div>

      {/* Horizontal scroll strip */}
      <div className="relative">
        {/* Back arrow — only when scrolled in */}
        {canScrollLeft && (
          <button
            data-testid={`btn-thread-prev-${thread.id}`}
            onClick={scrollBack}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center border border-border bg-background hover:bg-muted transition-colors"
            style={{ borderRadius: "2px" }}
            aria-label="Scroll back to start"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 11L5 7l4-4" stroke="hsl(30 10% 35%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}

        <div
          ref={scrollRef}
          onScroll={updateArrows}
          className="thread-scroll flex gap-4 overflow-x-auto"
          style={{
            padding: "0 max(1.5rem, calc((100vw - 680px) / 2))",
            paddingRight: "max(3rem, calc((100vw - 680px) / 2 + 1.5rem))",
            height: "400px",
            cursor: "grab",
          }}
        >
          {thread.slides.map((slide) => (
            <SlideCard key={slide.id} slide={slide} />
          ))}
        </div>
      </div>

      {/* Return indicator */}
      <div className="max-w-[680px] mx-auto px-6 md:px-0 mt-6 flex justify-end">
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.65rem",
            color: "hsl(30 10% 52%)",
            letterSpacing: "0.08em",
          }}
        >
          return to main thread &darr;
        </p>
      </div>
    </motion.div>
  );
}
