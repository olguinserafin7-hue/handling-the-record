import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="story"
      style={{
        height: "100svh",
        scrollSnapAlign: "start",
        scrollSnapStop: "always",
        position: "relative",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        paddingBottom: "clamp(3rem, 6svh, 5rem)",
        backgroundImage: "url('/images/hero/altadena-foothill-1880s.png')",
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
        overflow: "hidden",
      }}
    >
      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(10,8,5,0.32) 0%, rgba(10,8,5,0.60) 50%, rgba(10,8,5,0.88) 100%)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "640px",
          width: "100%",
          padding: "0 clamp(1.5rem, 5vw, 4rem)",
          marginLeft: "max(1.5rem, calc((100vw - 640px) / 2))",
        }}
      >
        {/* Kicker */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.65rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            fontWeight: 400,
            color: "#d8d1c4",
            marginBottom: "1.2rem",
          }}
        >
          UHI Altadena Archive
        </motion.p>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.5 }}
          style={{
            fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
            fontSize: "clamp(3rem, 7.5vw, 5.8rem)",
            fontWeight: 300,
            letterSpacing: "-0.025em",
            lineHeight: 0.92,
            color: "#f2ede4",
          }}
        >
          Handling the Record
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75 }}
          style={{
            fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
            fontSize: "clamp(1rem, 2.2vw, 1.4rem)",
            fontStyle: "italic",
            fontWeight: 400,
            color: "#e0d8cb",
            lineHeight: 1.4,
            marginTop: "1.4rem",
          }}
        >
          Christmas Tree Lane, archival gaps, and the labor the archive failed to hold
        </motion.p>

        {/* Body intro */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95 }}
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.85rem",
            fontWeight: 300,
            color: "#9e9488",
            lineHeight: 1.8,
            maxWidth: "440px",
            marginTop: "1.5rem",
            letterSpacing: "0.01em",
          }}
        >
          We entered the archive through a street lined with surviving deodars. We left with a set of questions about land, labor, memory, and the people the archive barely recorded.
        </motion.p>
      </div>

      {/* Scroll chevron */}
      <motion.div
        style={{
          position: "absolute",
          bottom: "1.8rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          style={{ color: "#9e9282", opacity: 0.5 }}
        >
          <path
            d="M5 7.5l5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </section>
  );
}
