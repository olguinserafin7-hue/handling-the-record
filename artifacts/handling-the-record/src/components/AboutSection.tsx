import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <motion.section
      ref={ref}
      id="about"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
      className="max-w-[680px] mx-auto w-full px-6 md:px-0 pt-16 pb-20"
    >
      <hr className="border-0 mb-8" style={{ borderTop: "1px solid hsl(30 10% 80%)" }} />

      <p
        className="mb-4"
        style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "0.65rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "hsl(0 55% 42%)",
        }}
      >
        About
      </p>

      <h2
        className="mb-7 font-normal"
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(1.5rem, 3.5vw, 2.1rem)",
          lineHeight: 1.2,
        }}
      >
        About This Project
      </h2>

      <div className="space-y-5">
        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "1.0625rem",
            lineHeight: 1.88,
            color: "hsl(30 10% 20%)",
          }}
        >
          This is a UCLA Urban Humanities project. We are students and visitors working with humility. The project investigates Altadena through Christmas Tree Lane, archival process, labor, landscape, and memory.
        </p>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "1.0625rem",
            lineHeight: 1.88,
            color: "hsl(30 10% 20%)",
          }}
        >
          The project is incomplete and invites further contribution. We do not claim to have resolved the questions we are asking. We are working in public precisely because we believe this research should be open to correction, addition, and response.
        </p>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "1.0625rem",
            lineHeight: 1.88,
            color: "hsl(30 10% 20%)",
          }}
        >
          If you have questions, materials, or responses, please use the Contribute section above.
        </p>
      </div>

      <div
        className="mt-10 pt-8"
        style={{ borderTop: "1px solid hsl(30 10% 85%)" }}
      >
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.72rem",
            color: "hsl(30 10% 52%)",
            lineHeight: 1.7,
            letterSpacing: "0.02em",
          }}
        >
          UCLA Urban Humanities Initiative · Altadena Archive Project
        </p>
      </div>
    </motion.section>
  );
}
