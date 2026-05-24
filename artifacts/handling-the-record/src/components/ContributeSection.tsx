import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { questions, archiveGuide } from "../data/questions";

export default function ContributeSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });
  const [submitted, setSubmitted] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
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
        What We Would Still Like to Know
      </p>

      <h2
        className="mb-6 font-normal"
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(1.5rem, 3.5vw, 2.1rem)",
          lineHeight: 1.2,
        }}
      >
        Many of our questions remain unanswered.
      </h2>

      <p
        className="mb-10"
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "1.0625rem",
          lineHeight: 1.85,
          color: "hsl(30 10% 22%)",
        }}
      >
        Some may have no answers left. But some might — and for those, we might need you.
      </p>

      {/* Questions */}
      <div className="space-y-0 mb-14">
        {questions.map((q, i) => (
          <div
            key={q.id}
            className="py-6"
            style={{ borderTop: "1px solid hsl(30 10% 83%)" }}
          >
            <p
              className="mb-1"
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.62rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "hsl(0 55% 42%)",
                marginBottom: "0.5rem",
              }}
            >
              Question {i + 1}
            </p>
            <p
              className="mb-3 font-normal"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "1.1rem",
                lineHeight: 1.4,
                color: "hsl(30 10% 15%)",
              }}
            >
              {q.question}
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "0.82rem",
                color: "hsl(30 10% 40%)",
                lineHeight: 1.65,
              }}
            >
              {q.context}
            </p>
          </div>
        ))}
        <div style={{ borderTop: "1px solid hsl(30 10% 83%)" }} />
      </div>

      {/* Contribution form */}
      <p
        className="mb-6"
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "1.0625rem",
          lineHeight: 1.85,
          color: "hsl(30 10% 22%)",
        }}
      >
        We have many more questions than these. If you find something, or know something we don't, we would like to hear from you.
      </p>

      {submitted ? (
        <div
          className="py-8 px-6 text-center"
          style={{ border: "1px solid hsl(30 10% 80%)", background: "hsl(40 20% 94%)" }}
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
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
                fontFamily: "'Cormorant Garamond', Georgia, serif",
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

      {/* Your Turn section */}
      <div className="mt-20">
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
          Your Turn
        </p>

        <h3
          className="mb-6 font-normal"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(1.3rem, 3vw, 1.8rem)",
            lineHeight: 1.25,
          }}
        >
          What Story Do You Want to Tell?
        </h3>

        <div className="space-y-5 mb-8">
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.0625rem",
              lineHeight: 1.85,
              color: "hsl(30 10% 22%)",
            }}
          >
            This project began with a tree and a nagging question, and it led us to many more questions than we started with. What we have built here is not an authoritative account of Altadena. It is one story, shaped by our own obsessions, our positionality as outsiders, our particular fascination with what archives keep and what they forget.
          </p>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.0625rem",
              lineHeight: 1.85,
              color: "hsl(30 10% 22%)",
            }}
          >
            There are so many stories in this landscape, and you can tell them. Your question is as valid as ours was. Start somewhere small, and follow what nags at you.
          </p>
        </div>

        <button
          data-testid="btn-archive-guide-toggle"
          onClick={() => setShowGuide(!showGuide)}
          className="transition-colors duration-200"
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.72rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "hsl(0 55% 42%)",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
        >
          {showGuide ? "Hide" : "How to use an archive"} {showGuide ? "−" : "+"}
        </button>

        {showGuide && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.3 }}
            className="mt-6 space-y-0"
          >
            {archiveGuide.map((resource, i) => (
              <div
                key={i}
                className="py-4"
                style={{ borderTop: "1px solid hsl(30 10% 85%)" }}
              >
                <p
                  className="mb-1"
                  style={{
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    fontSize: "0.8rem",
                    color: "hsl(30 10% 25%)",
                    fontWeight: 500,
                  }}
                >
                  {resource.title}
                </p>
                <p
                  style={{
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    fontSize: "0.77rem",
                    color: "hsl(30 10% 45%)",
                    lineHeight: 1.6,
                  }}
                >
                  {resource.description}
                </p>
              </div>
            ))}
            <div style={{ borderTop: "1px solid hsl(30 10% 85%)" }} />
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}
