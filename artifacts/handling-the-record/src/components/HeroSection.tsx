import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="story"
      className="relative w-full h-screen min-h-[600px] flex flex-col justify-end pb-20"
      style={{
        backgroundImage: "url('/images/hero/altadena-foothill-1880s.png')",
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Warm dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to bottom, rgba(18,12,6,0.45) 0%, rgba(18,12,6,0.72) 60%, rgba(18,12,6,0.88) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[640px] mx-auto w-full px-6 md:px-0">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-label text-xs tracking-widest mb-3"
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            color: "#c9433a",
            letterSpacing: "0.18em",
          }}
        >
          UHI ALTADENA ARCHIVE
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="leading-tight font-normal"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(2.6rem, 6vw, 4.5rem)",
            color: "#f5f0e8",
            lineHeight: 1.1,
          }}
        >
          Handling the Record
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-4 italic"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(1rem, 2.2vw, 1.3rem)",
            color: "#d4c9b8",
            lineHeight: 1.45,
          }}
        >
          Christmas Tree Lane, archival gaps, and the labor the archive failed to hold
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mt-6 leading-relaxed"
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.9375rem",
            color: "#a89e8e",
            lineHeight: 1.75,
            maxWidth: "480px",
          }}
        >
          We entered the archive through a street lined with surviving deodars. We left with a set of questions about land, labor, memory, and the people the archive barely recorded.
        </motion.p>
      </div>

      {/* Scroll chevron */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          style={{ color: "#9e9282", opacity: 0.7 }}
        >
          <path
            d="M5 7.5l5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </section>
  );
}
