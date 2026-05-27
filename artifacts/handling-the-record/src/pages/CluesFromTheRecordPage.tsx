import { useEffect, useState } from "react";
import { Link } from "wouter";

interface Clue {
  answer: string;
  clue: string;
  explanation?: string;
}

const CLUES: Clue[] = [
  {
    answer: "LEGIBILITY",
    clue: "What archives govern: what can be said, known, and remembered.",
    explanation:
      "The archive does not simply store knowledge. It helps decide what becomes readable as knowledge.",
  },
  {
    answer: "REPERTOIRE",
    clue: "Embodied knowledge that lives outside written records.",
    explanation:
      "Some histories survive through practice, memory, movement, and oral transmission rather than documents.",
  },
  {
    answer: "RESIDUE",
    clue: "A minor trace that persists because it was never meant to be preserved.",
  },
  {
    answer: "COUNTERMEMORY",
    clue: "Memory built from what institutions discarded.",
  },
  {
    answer: "DISTRIBUTED",
    clue: "How archives exist across many institutions, places, and systems rather than one single repository.",
  },
  {
    answer: "EMBODIED",
    clue: "A kind of knowledge carried through presence, memory, touch, movement, and practice.",
  },
  {
    answer: "SPATIAL",
    clue: "The archive understood through sites, maps, routes, and physical locations.",
  },
  {
    answer: "MATERIALS",
    clue: "The documents, maps, images, folders, and objects handled in research.",
  },
  {
    answer: "ABSENCE",
    clue: "Not empty space, but evidence of what the archive was not built to hold.",
    explanation:
      "The missing names of the laborers became one of the project's central forms of evidence.",
  },
  {
    answer: "OMISSION",
    clue: "What the record leaves out, sometimes structurally.",
  },
  {
    answer: "FABULATION",
    clue: "A method for working with archival gaps without pretending to fully recover what is lost.",
    explanation:
      "Fabulation names a careful method for approaching gaps without pretending the archive can fully repair them.",
  },
  {
    answer: "POSITIONALITY",
    clue: "The need to acknowledge where we stand as visitors, students, and researchers.",
  },
  {
    answer: "TRACE",
    clue: "A partial piece of evidence that points toward something larger.",
  },
  {
    answer: "THREAD",
    clue: "A path pulled from the main story into a deeper one.",
  },
  {
    answer: "DEODAR",
    clue: "The tree that begins the story and carries it backward.",
  },
  {
    answer: "SPHINX",
    clue: "Nearby ranch whose journals offered a partial trace of Chinese labor.",
  },
  {
    answer: "HOAG",
    clue: "The foreman whose name survived while the laborers' names did not.",
  },
];

type Status = "idle" | "correct" | "incorrect" | "revealed";

export default function CluesFromTheRecordPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <div
      style={{
        background: "hsl(40 30% 94%)",
        minHeight: "100svh",
        padding:
          "clamp(5rem, 12svh, 8rem) clamp(1.5rem, 6vw, 4rem) clamp(5rem, 12svh, 8rem)",
        color: "hsl(30 10% 14%)",
      }}
    >
      <style>{`
        .clues-input:focus-visible {
          outline: none;
          border-bottom-color: hsl(0 55% 42%) !important;
          box-shadow: 0 2px 0 0 hsl(0 55% 42% / 0.35);
        }
        .clues-button:focus-visible {
          outline: 2px solid hsl(0 55% 42% / 0.6);
          outline-offset: 2px;
        }
      `}</style>
      <article
        style={{
          maxWidth: "760px",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.72rem",
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "hsl(0 55% 42%)",
            margin: "0 0 1.4rem",
          }}
        >
          Method Note · Archive Move
        </p>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
            fontSize: "clamp(2.6rem, 5.5vw, 4.2rem)",
            fontWeight: 400,
            lineHeight: 1.02,
            letterSpacing: "-0.025em",
            margin: "0 0 1.2rem",
          }}
        >
          Clues from the Record
        </h1>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(1.1rem, 1.55vw, 1.3rem)",
            color: "hsl(30 10% 36%)",
            margin: "0 0 2.2rem",
            lineHeight: 1.5,
          }}
        >
          A small puzzle of names, places, and absences gathered from the
          archive.
        </p>
        <div
          style={{
            width: "48px",
            height: "1px",
            background: "hsl(30 10% 55%)",
            margin: "0 0 2.4rem",
          }}
        />
        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(1.1rem, 1.5vw, 1.25rem)",
            lineHeight: 1.78,
            color: "hsl(30 10% 22%)",
            margin: "0 0 clamp(3rem, 6svh, 5rem)",
          }}
        >
          This is not a test. It is a way of noticing what the record has
          asked you to remember. Some clues point to names and places; others
          point to the methods we used to read with and against the archive.
        </p>

        <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {CLUES.map((clue, idx) => (
            <ClueItem key={clue.answer} index={idx + 1} clue={clue} />
          ))}
        </ol>

        <div
          style={{
            marginTop: "clamp(4rem, 8svh, 6rem)",
            paddingTop: "2rem",
            borderTop: "1px solid hsl(30 10% 78%)",
            textAlign: "center",
          }}
        >
          <Link
            href="/"
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.78rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "hsl(30 10% 38%)",
              textDecoration: "underline",
              textDecorationThickness: "1px",
              textUnderlineOffset: "0.3em",
              textDecorationColor: "hsl(30 10% 38% / 0.45)",
            }}
          >
            ← Return to the main thread
          </Link>
        </div>
      </article>
    </div>
  );
}

function ClueItem({ index, clue }: { index: number; clue: Clue }) {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const normalized = value.trim().toUpperCase();
  const isLocked = status === "correct" || status === "revealed";

  function check(e: React.FormEvent) {
    e.preventDefault();
    if (isLocked) return;
    if (normalized === clue.answer) {
      setStatus("correct");
      setValue(clue.answer);
    } else {
      setStatus("incorrect");
    }
  }

  function reveal() {
    if (isLocked) return;
    setStatus("revealed");
    setValue(clue.answer);
  }

  return (
    <li
      style={{
        padding: "1.8rem 0 2rem",
        borderTop: "1px solid hsl(30 10% 78%)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "1.2rem",
          marginBottom: "0.8rem",
        }}
      >
        <span
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.7rem",
            letterSpacing: "0.22em",
            color: "hsl(30 10% 50%)",
            minWidth: "2.4rem",
          }}
        >
          {String(index).padStart(2, "0")}
        </span>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(1.1rem, 1.5vw, 1.25rem)",
            lineHeight: 1.55,
            color: "hsl(30 10% 18%)",
            margin: 0,
            flex: 1,
          }}
        >
          {clue.clue}
        </p>
      </div>

      <form
        onSubmit={check}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.8rem",
          marginLeft: "3.6rem",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          value={value}
          onChange={(e) => {
            if (!isLocked) {
              setValue(e.target.value);
              if (status === "incorrect") setStatus("idle");
            }
          }}
          disabled={isLocked}
          aria-label={`Answer for clue ${index}: ${clue.clue}`}
          spellCheck={false}
          autoComplete="off"
          className="clues-input"
          style={{
            flex: "1 1 220px",
            background: "transparent",
            border: "none",
            borderBottom: `1px solid ${
              status === "correct"
                ? "hsl(140 30% 38%)"
                : status === "incorrect"
                  ? "hsl(0 55% 42%)"
                  : "hsl(30 10% 55%)"
            }`,
            padding: "0.5rem 0",
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.95rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "hsl(30 10% 14%)",
            outline: "none",
          }}
        />
        {!isLocked && (
          <>
            <button type="submit" className="clues-button" style={pillButton}>
              Check
            </button>
            <button
              type="button"
              onClick={reveal}
              className="clues-button"
              style={{ ...pillButton, color: "hsl(30 10% 45%)" }}
            >
              Reveal
            </button>
          </>
        )}
        {status === "correct" && (
          <span style={tagStyle("hsl(140 30% 32%)")}>Correct</span>
        )}
        {status === "revealed" && (
          <span style={tagStyle("hsl(30 10% 45%)")}>Revealed</span>
        )}
      </form>

      {status === "incorrect" && (
        <p
          style={{
            margin: "0.8rem 0 0 3.6rem",
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.78rem",
            letterSpacing: "0.04em",
            color: "hsl(0 55% 42%)",
          }}
        >
          Not yet. Try again, or reveal.
        </p>
      )}

      {isLocked && clue.explanation && (
        <p
          style={{
            margin: "1rem 0 0 3.6rem",
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(1rem, 1.35vw, 1.15rem)",
            lineHeight: 1.6,
            color: "hsl(30 10% 30%)",
            maxWidth: "560px",
          }}
        >
          {clue.explanation}
        </p>
      )}
    </li>
  );
}

const pillButton: React.CSSProperties = {
  background: "transparent",
  border: "1px solid hsl(30 10% 55%)",
  padding: "0.45rem 0.95rem",
  fontFamily: "'IBM Plex Sans', sans-serif",
  fontSize: "0.7rem",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: "hsl(30 10% 22%)",
  cursor: "pointer",
};

function tagStyle(color: string): React.CSSProperties {
  return {
    fontFamily: "'IBM Plex Sans', sans-serif",
    fontSize: "0.7rem",
    letterSpacing: "0.22em",
    textTransform: "uppercase",
    color,
  };
}
