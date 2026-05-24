import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import type { Essay } from "../data/essays";

interface EssayPortalProps {
  essay: Essay;
}

export default function EssayPortal({ essay }: EssayPortalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <div
      ref={ref}
      id={`portal-${essay.slug}`}
      style={{
        height: "100svh",
        scrollSnapAlign: "start",
        scrollSnapStop: "always",
        position: "relative",
        overflow: "hidden",
        background: "hsl(30 8% 10%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Background image */}
      {essay.portalImage && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url('${essay.portalImage}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 0,
            filter: "grayscale(30%)",
          }}
        />
      )}

      {/* Dark overlay — editorial */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(10,8,5,0.92) 0%, rgba(10,8,5,0.78) 60%, rgba(10,8,5,0.88) 100%)",
          zIndex: 1,
        }}
      />

      {/* Left accent rule */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "3px",
          background: "hsl(0 55% 42%)",
          zIndex: 2,
        }}
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
        transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "680px",
          width: "100%",
          padding: "0 clamp(2rem, 8vw, 6rem)",
        }}
      >
        {/* Pull this thread label */}
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.58rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "hsl(0 55% 55%)",
            marginBottom: "0.6rem",
          }}
        >
          Pull this thread
        </p>

        {/* Thread label */}
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.6rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(216, 209, 196, 0.45)",
            marginBottom: "1.8rem",
          }}
        >
          {essay.threadLabel}
        </p>

        {/* Essay title */}
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
            fontSize: "clamp(2rem, 5.5vw, 5rem)",
            fontWeight: 300,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            color: "#f2ede4",
            marginBottom: "1.4rem",
            whiteSpace: "pre-line",
          }}
        >
          {essay.title}
        </h2>

        {/* Summary */}
        <p
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(0.95rem, 1.5vw, 1.15rem)",
            lineHeight: 1.72,
            color: "rgba(200, 192, 178, 0.75)",
            maxWidth: "520px",
            marginBottom: "2.8rem",
          }}
        >
          {essay.summary}
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
          <Link href={`/essays/${essay.slug}`}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.6rem",
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#f2ede4",
                textDecoration: "none",
                borderBottom: "1px solid rgba(242, 237, 228, 0.3)",
                paddingBottom: "0.15rem",
                cursor: "pointer",
              }}
            >
              Read the essay
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </Link>

          <p
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.58rem",
              color: "rgba(200, 192, 178, 0.3)",
              letterSpacing: "0.08em",
            }}
          >
            or continue scrolling ↓
          </p>
        </div>
      </motion.div>
    </div>
  );
}
