import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const questions = [
  "Who planted the deodars?",
  "What did Thomas Hoag know?",
  "What records of Chinese American labor in Altadena remain outside institutional archives?",
  "What photographs, oral histories, documents, or memories still exist in families, garages, community spaces, or local collections?",
];

export default function ContributeSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    affiliation: "",
    knowledge: "",
    email: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.section
      ref={ref}
      id="contribute"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
      className="max-w-[680px] mx-auto w-full px-6 md:px-0 pt-20 pb-16"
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
        Contribute
      </p>

      <h2
        className="mb-6 font-normal"
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "clamp(1.5rem, 3.5vw, 2.1rem)",
          lineHeight: 1.2,
        }}
      >
        We Are Still Looking
      </h2>

      <p
        className="mb-8"
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "1.0625rem",
          lineHeight: 1.85,
          color: "hsl(30 10% 25%)",
        }}
      >
        This archive is unfinished. If you have information, photographs, oral histories, documents, or any other materials that might help answer the following questions, we want to hear from you.
      </p>

      <div className="space-y-4 mb-12">
        {questions.map((q, i) => (
          <div
            key={i}
            className="pl-4 py-1"
            style={{ borderLeft: "1px solid hsl(30 10% 78%)" }}
          >
            <p
              className="italic"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "1rem",
                color: "hsl(30 10% 22%)",
                lineHeight: 1.6,
              }}
            >
              {q}
            </p>
          </div>
        ))}
      </div>

      {submitted ? (
        <div
          className="py-8 px-6 text-center"
          style={{
            border: "1px solid hsl(30 10% 80%)",
            background: "hsl(40 20% 94%)",
          }}
        >
          <p
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "1rem",
              color: "hsl(30 10% 25%)",
              lineHeight: 1.7,
            }}
          >
            Thank you. We will be in touch.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label
                htmlFor="contrib-name"
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.7rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "hsl(30 10% 45%)",
                  display: "block",
                }}
              >
                Name (optional)
              </label>
              <input
                id="contrib-name"
                data-testid="input-contrib-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-transparent px-3 py-2 text-foreground outline-none"
                style={{
                  border: "1px solid hsl(30 10% 78%)",
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.875rem",
                  borderRadius: "1px",
                }}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contrib-affiliation"
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.7rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "hsl(30 10% 45%)",
                  display: "block",
                }}
              >
                Affiliation (optional)
              </label>
              <input
                id="contrib-affiliation"
                data-testid="input-contrib-affiliation"
                type="text"
                value={form.affiliation}
                onChange={(e) => setForm({ ...form, affiliation: e.target.value })}
                className="w-full bg-transparent px-3 py-2 text-foreground outline-none"
                style={{
                  border: "1px solid hsl(30 10% 78%)",
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: "0.875rem",
                  borderRadius: "1px",
                }}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contrib-knowledge"
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "hsl(30 10% 45%)",
                display: "block",
              }}
            >
              What do you have or know?
            </label>
            <textarea
              id="contrib-knowledge"
              data-testid="input-contrib-knowledge"
              value={form.knowledge}
              onChange={(e) => setForm({ ...form, knowledge: e.target.value })}
              rows={5}
              className="w-full bg-transparent px-3 py-2 text-foreground outline-none resize-vertical"
              style={{
                border: "1px solid hsl(30 10% 78%)",
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "0.9375rem",
                lineHeight: 1.75,
                borderRadius: "1px",
              }}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contrib-email"
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "hsl(30 10% 45%)",
                display: "block",
              }}
            >
              Email (optional, if you would like us to follow up)
            </label>
            <input
              id="contrib-email"
              data-testid="input-contrib-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-transparent px-3 py-2 text-foreground outline-none"
              style={{
                border: "1px solid hsl(30 10% 78%)",
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.875rem",
                borderRadius: "1px",
              }}
            />
          </div>

          <div className="flex justify-start">
            <button
              type="submit"
              data-testid="btn-contribute-submit"
              className="px-6 py-2.5 transition-colors duration-200 hover:bg-foreground hover:text-background"
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.72rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                border: "1px solid hsl(30 10% 35%)",
                color: "hsl(30 10% 25%)",
                background: "transparent",
                borderRadius: "1px",
                cursor: "pointer",
              }}
            >
              Submit
            </button>
          </div>
        </form>
      )}
    </motion.section>
  );
}
