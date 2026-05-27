import { useEffect, useMemo, useRef, useState, useCallback } from "react";

type Dir = "A" | "D";

interface Placement {
  answer: string;
  row: number;
  col: number;
  dir: Dir;
  clue: string;
  explanation?: string;
}

const SIZE = 21;

const PLACEMENTS: Placement[] = [
  { answer: "FABULATION", row: 0, col: 14, dir: "D", clue: "A method for working with archival gaps without pretending to fully recover what is lost.", explanation: "Fabulation names a careful way of approaching gaps without pretending the archive can fully repair them." },
  { answer: "REPERTOIRE", row: 2, col: 3, dir: "A", clue: "Embodied knowledge that lives outside written records.", explanation: "Some histories survive through practice, memory, movement, and oral transmission rather than documents." },
  { answer: "POSITIONALITY", row: 2, col: 5, dir: "D", clue: "The need to acknowledge where we stand as visitors, students, and researchers.", explanation: "The project had to acknowledge that we were visitors reading a place we did not own." },
  { answer: "TRACE", row: 4, col: 12, dir: "D", clue: "A partial piece of evidence that points toward something larger." },
  { answer: "MATERIALS", row: 5, col: 8, dir: "A", clue: "The documents, maps, images, folders, and objects handled in research." },
  { answer: "LEGIBILITY", row: 7, col: 9, dir: "D", clue: "What archives govern: what can be said, known, and remembered.", explanation: "The archive does not simply store knowledge. It helps decide what becomes readable as knowledge." },
  { answer: "COUNTERMEMORY", row: 8, col: 4, dir: "A", clue: "Memory built from what institutions discarded.", explanation: "Countermemory is built from what dominant records neglect, discard, or fail to recognize." },
  { answer: "SPATIAL", row: 10, col: 0, dir: "A", clue: "The archive understood through sites, maps, routes, and physical locations." },
  { answer: "SPHINX", row: 10, col: 0, dir: "D", clue: "Nearby ranch whose journals offered a partial trace of Chinese labor." },
  { answer: "ABSENCE", row: 10, col: 2, dir: "D", clue: "Not empty space, but evidence of what the archive was not built to hold.", explanation: "The missing names of the laborers became one of the project's central forms of evidence." },
  { answer: "DISTRIBUTED", row: 12, col: 4, dir: "A", clue: "How archives exist across many institutions, places, and systems rather than one single repository." },
  { answer: "THREAD", row: 12, col: 7, dir: "D", clue: "A path pulled from the main story into a deeper one.", explanation: "A thread is a route through the project: a way to pull one story from another without closing the archive." },
  { answer: "EMBODIED", row: 12, col: 13, dir: "D", clue: "A kind of knowledge carried through presence, memory, touch, movement, and practice." },
  { answer: "RESIDUE", row: 14, col: 16, dir: "D", clue: "A minor trace that persists because it was never meant to be preserved.", explanation: "Residues are minor traces: fragments that remain even when institutions did not intend to preserve them." },
  { answer: "DEODAR", row: 15, col: 15, dir: "A", clue: "The Himalayan cedar that begins the story and carries it backward." },
  { answer: "HOAG", row: 16, col: 11, dir: "D", clue: "The foreman whose name survived while the laborers' names did not." },
  { answer: "OMISSION", row: 17, col: 11, dir: "A", clue: "What the record leaves out, sometimes structurally." },
];

interface CellData {
  letter: string;
  words: number[];
  number?: number;
}

interface Geometry {
  grid: (CellData | null)[][];
  acrossOrder: number[];
  downOrder: number[];
  wordCells: { r: number; c: number }[][];
}

function buildGeometry(): Geometry {
  const grid: (CellData | null)[][] = Array.from({ length: SIZE }, () =>
    Array<CellData | null>(SIZE).fill(null),
  );
  const wordCells: { r: number; c: number }[][] = PLACEMENTS.map(() => []);

  PLACEMENTS.forEach((p, wi) => {
    for (let k = 0; k < p.answer.length; k++) {
      const r = p.dir === "D" ? p.row + k : p.row;
      const c = p.dir === "A" ? p.col + k : p.col;
      if (!grid[r][c]) grid[r][c] = { letter: p.answer[k], words: [] };
      grid[r][c]!.words.push(wi);
      wordCells[wi].push({ r, c });
    }
  });

  // Number cells by reading order
  let n = 1;
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const cell = grid[r][c];
      if (!cell) continue;
      const isStart = PLACEMENTS.some((p) => p.row === r && p.col === c);
      if (isStart) {
        cell.number = n++;
      }
    }
  }

  // Build ordered across/down lists by reading order
  const acrossOrder: number[] = [];
  const downOrder: number[] = [];
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      PLACEMENTS.forEach((p, i) => {
        if (p.row === r && p.col === c) {
          if (p.dir === "A") acrossOrder.push(i);
          else downOrder.push(i);
        }
      });
    }
  }

  return { grid, acrossOrder, downOrder, wordCells };
}

const key = (r: number, c: number) => `${r},${c}`;

export default function CluesFromTheRecordPage() {
  const geometry = useMemo(buildGeometry, []);
  const { grid, acrossOrder, downOrder, wordCells } = geometry;

  const [letters, setLetters] = useState<Record<string, string>>({});
  const [activeWord, setActiveWord] = useState<number>(acrossOrder[0] ?? 0);
  const [activeCell, setActiveCell] = useState<{ r: number; c: number }>(() => {
    const first = PLACEMENTS[acrossOrder[0] ?? 0];
    return { r: first.row, c: first.col };
  });
  const [checked, setChecked] = useState(false);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  const inputs = useRef<Map<string, HTMLInputElement>>(new Map());

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const focusCell = useCallback((r: number, c: number) => {
    const el = inputs.current.get(key(r, c));
    el?.focus();
    el?.select();
  }, []);

  const selectWord = useCallback(
    (wordIdx: number) => {
      const p = PLACEMENTS[wordIdx];
      setActiveWord(wordIdx);
      setActiveCell({ r: p.row, c: p.col });
      // focus after state has been applied
      setTimeout(() => focusCell(p.row, p.col), 0);
    },
    [focusCell],
  );

  const selectCell = useCallback((r: number, c: number) => {
    const cell = grid[r][c];
    if (!cell) return;
    setActiveCell({ r, c });
    setActiveWord((prev) => {
      if (cell.words.includes(prev)) return prev;
      // Prefer across, else down
      const across = cell.words.find((wi) => PLACEMENTS[wi].dir === "A");
      const down = cell.words.find((wi) => PLACEMENTS[wi].dir === "D");
      return across ?? down ?? prev;
    });
    setTimeout(() => focusCell(r, c), 0);
  }, [grid, focusCell]);

  const toggleDirection = useCallback(
    (r: number, c: number) => {
      const cell = grid[r][c];
      if (!cell || cell.words.length < 2) return;
      const other = cell.words.find((wi) => wi !== activeWord);
      if (other !== undefined) setActiveWord(other);
    },
    [grid, activeWord],
  );

  const advance = useCallback(
    (r: number, c: number, forward: boolean) => {
      const word = PLACEMENTS[activeWord];
      const dRow = word.dir === "D" ? (forward ? 1 : -1) : 0;
      const dCol = word.dir === "A" ? (forward ? 1 : -1) : 0;
      const nr = r + dRow;
      const nc = c + dCol;
      if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) return;
      if (!grid[nr][nc]) return;
      setActiveCell({ r: nr, c: nc });
      focusCell(nr, nc);
    },
    [activeWord, grid, focusCell],
  );

  const handleInput = useCallback(
    (r: number, c: number, raw: string) => {
      const ch = (raw.match(/[a-zA-Z]/)?.[0] ?? "").toUpperCase();
      if (!ch) return;
      setLetters((prev) => ({ ...prev, [key(r, c)]: ch }));
      setChecked(false);
      advance(r, c, true);
    },
    [advance],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>, r: number, c: number) => {
      const k = e.key;
      if (k === "Backspace") {
        e.preventDefault();
        if (letters[key(r, c)]) {
          setLetters((prev) => {
            const next = { ...prev };
            delete next[key(r, c)];
            return next;
          });
        } else {
          advance(r, c, false);
          // also clear the previous cell
          const word = PLACEMENTS[activeWord];
          const pr = r - (word.dir === "D" ? 1 : 0);
          const pc = c - (word.dir === "A" ? 1 : 0);
          if (pr >= 0 && pc >= 0 && grid[pr]?.[pc]) {
            setLetters((prev) => {
              const next = { ...prev };
              delete next[key(pr, pc)];
              return next;
            });
          }
        }
        return;
      }
      if (k === " ") {
        e.preventDefault();
        toggleDirection(r, c);
        return;
      }
      const arrow: Record<string, [number, number, Dir]> = {
        ArrowUp: [-1, 0, "D"],
        ArrowDown: [1, 0, "D"],
        ArrowLeft: [0, -1, "A"],
        ArrowRight: [0, 1, "A"],
      };
      if (arrow[k]) {
        e.preventDefault();
        const [dr, dc, dir] = arrow[k];
        // If the current word direction doesn't match arrow direction, just switch direction if cell has that word
        const cell = grid[r][c];
        if (cell) {
          const wordInDir = cell.words.find((wi) => PLACEMENTS[wi].dir === dir);
          if (wordInDir !== undefined && wordInDir !== activeWord) {
            setActiveWord(wordInDir);
          }
        }
        let nr = r + dr;
        let nc = c + dc;
        while (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) {
          if (grid[nr][nc]) {
            setActiveCell({ r: nr, c: nc });
            focusCell(nr, nc);
            return;
          }
          nr += dr;
          nc += dc;
        }
      }
    },
    [letters, advance, toggleDirection, grid, activeWord, focusCell],
  );

  const activeWordCells = wordCells[activeWord] ?? [];
  const activeWordSet = new Set(activeWordCells.map((p) => key(p.r, p.c)));

  function onCheck() {
    setChecked(true);
  }
  function onClear() {
    setLetters({});
    setChecked(false);
  }
  function onReveal() {
    // Reveal the currently active word
    const cells = wordCells[activeWord];
    const p = PLACEMENTS[activeWord];
    const updates: Record<string, string> = {};
    cells.forEach((cellPos, i) => {
      updates[key(cellPos.r, cellPos.c)] = p.answer[i];
    });
    setLetters((prev) => ({ ...prev, ...updates }));
    setRevealed((prev) => new Set(prev).add(activeWord));
  }

  const base = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <div
      style={{
        background: "hsl(40 30% 94%)",
        minHeight: "100svh",
        padding:
          "clamp(5rem, 12svh, 8rem) clamp(1rem, 4vw, 3rem) clamp(5rem, 12svh, 8rem)",
        color: "hsl(30 10% 14%)",
      }}
    >
      <style>{`
        .cw-cell-input {
          width: 100%;
          height: 100%;
          border: none;
          background: transparent;
          text-align: center;
          font-family: 'IBM Plex Sans', sans-serif;
          font-size: clamp(0.85rem, 1.4vw, 1.05rem);
          font-weight: 500;
          letter-spacing: 0;
          text-transform: uppercase;
          color: hsl(30 10% 14%);
          outline: none;
          padding: 0;
          caret-color: hsl(0 55% 42%);
        }
        .cw-cell-input:focus-visible { outline: none; }
        .cw-cell {
          position: relative;
          width: clamp(28px, 3.4vw, 36px);
          height: clamp(28px, 3.4vw, 36px);
          border: 1px solid hsl(30 10% 62%);
          background: hsl(40 30% 96%);
          box-sizing: border-box;
        }
        .cw-cell.is-empty {
          border: none;
          background: transparent;
        }
        .cw-cell.is-in-word { background: hsl(40 40% 92%); }
        .cw-cell.is-active { background: hsl(40 50% 86%); border-color: hsl(30 15% 38%); }
        .cw-cell .cw-num {
          position: absolute;
          top: 1px;
          left: 2px;
          font-family: 'IBM Plex Sans', sans-serif;
          font-size: 0.55rem;
          line-height: 1;
          color: hsl(30 10% 38%);
          pointer-events: none;
        }
        .cw-cell .cw-wrong {
          position: absolute;
          bottom: 1px;
          right: 2px;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: hsl(0 30% 50%);
          opacity: 0.7;
          pointer-events: none;
        }
        .cw-button {
          background: transparent;
          border: 1px solid hsl(30 10% 55%);
          padding: 0.45rem 0.95rem;
          font-family: 'IBM Plex Sans', sans-serif;
          font-size: 0.7rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: hsl(30 10% 22%);
          cursor: pointer;
        }
        .cw-button:focus-visible {
          outline: 2px solid hsl(0 55% 42% / 0.6);
          outline-offset: 2px;
        }
        .cw-clue {
          display: flex;
          gap: 0.7rem;
          padding: 0.45rem 0.5rem;
          cursor: pointer;
          border: none;
          border-left: 2px solid transparent;
          background: transparent;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(1rem, 1.25vw, 1.1rem);
          line-height: 1.45;
          color: hsl(30 10% 22%);
          text-align: left;
        }
        .cw-clue:focus-visible {
          outline: 2px solid hsl(0 55% 42% / 0.6);
          outline-offset: -2px;
        }
        .cw-clue:hover { background: hsl(40 35% 92%); }
        .cw-clue.is-active {
          background: hsl(40 45% 90%);
          border-left-color: hsl(0 55% 42%);
        }
        .cw-clue-num {
          font-family: 'IBM Plex Sans', sans-serif;
          font-size: 0.72rem;
          letter-spacing: 0.06em;
          color: hsl(30 10% 45%);
          min-width: 1.6rem;
          padding-top: 0.25rem;
        }
        .cw-clue-explanation {
          margin: 0.4rem 0 0 2.3rem;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic;
          font-size: 0.98rem;
          line-height: 1.55;
          color: hsl(30 10% 32%);
        }
        @media (max-width: 880px) {
          .cw-layout { flex-direction: column; }
          .cw-grid-wrap { overflow-x: auto; padding-bottom: 0.5rem; }
        }
      `}</style>

      <article style={{ maxWidth: "1180px", margin: "0 auto" }}>
        <header style={{ maxWidth: "760px", marginBottom: "clamp(2.5rem, 5svh, 4rem)" }}>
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
            Archival Puzzle · A Memory Exercise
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
              margin: "0 0 1.8rem",
              lineHeight: 1.5,
            }}
          >
            A small puzzle of names, places, methods, and absences gathered from the archive.
          </p>
          <div style={{ width: "48px", height: "1px", background: "hsl(30 10% 55%)", margin: "0 0 1.8rem" }} />
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(1.05rem, 1.4vw, 1.2rem)",
              lineHeight: 1.7,
              color: "hsl(30 10% 22%)",
              margin: 0,
            }}
          >
            Each clue is a small trace. Some point to names and places; others
            point to the methods we used to read with and against the archive.
            As you move through the puzzle, gather what stayed with you:
            fragments, absences, materials, and the words that helped organize
            the record.
          </p>
        </header>

        <div className="cw-layout" style={{ display: "flex", gap: "clamp(1.5rem, 3vw, 3rem)", alignItems: "flex-start" }}>
          {/* Grid + buttons */}
          <div style={{ flex: "0 0 auto" }}>
            <div className="cw-grid-wrap">
              <div
                role="grid"
                aria-label="Crossword grid"
                style={{ display: "inline-block", border: "1px solid hsl(30 15% 38%)", background: "hsl(40 30% 96%)" }}
              >
                {grid.map((row, r) => (
                  <div key={r} role="row" style={{ display: "flex" }}>
                    {row.map((cell, c) => {
                      if (!cell) return <div key={c} className="cw-cell is-empty" />;
                      const k = key(r, c);
                      const isActive = activeCell.r === r && activeCell.c === c;
                      const isInWord = activeWordSet.has(k);
                      const userLetter = letters[k] ?? "";
                      const isWrong =
                        checked && userLetter !== "" && userLetter !== cell.letter;
                      return (
                        <div
                          key={c}
                          role="gridcell"
                          className={`cw-cell ${isActive ? "is-active" : isInWord ? "is-in-word" : ""}`}
                        >
                          {cell.number !== undefined && (
                            <span className="cw-num">{cell.number}</span>
                          )}
                          <input
                            ref={(el) => {
                              if (el) inputs.current.set(k, el);
                              else inputs.current.delete(k);
                            }}
                            className="cw-cell-input"
                            value={userLetter}
                            maxLength={1}
                            inputMode="text"
                            autoCapitalize="characters"
                            autoCorrect="off"
                            spellCheck={false}
                            aria-label={`Row ${r + 1} column ${c + 1}${cell.number ? `, clue ${cell.number}` : ""}`}
                            onChange={(e) => handleInput(r, c, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, r, c)}
                            onFocus={() => selectCell(r, c)}
                            onMouseDown={(e) => {
                              if (isActive) {
                                e.preventDefault();
                                toggleDirection(r, c);
                                focusCell(r, c);
                              }
                            }}
                          />
                          {isWrong && <span className="cw-wrong" aria-hidden />}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: "0.6rem", marginTop: "1.2rem", flexWrap: "wrap" }}>
              <button className="cw-button" onClick={onCheck}>Check</button>
              <button className="cw-button" onClick={onReveal}>Reveal Word</button>
              <button className="cw-button" onClick={onClear}>Clear</button>
            </div>
            {checked && (
              <p
                style={{
                  marginTop: "0.9rem",
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "0.95rem",
                  color: "hsl(30 10% 40%)",
                  maxWidth: "32em",
                }}
              >
                A small dot marks a letter that does not yet match the record.
              </p>
            )}
          </div>

          {/* Clue panels */}
          <div style={{ flex: "1 1 360px", minWidth: 0 }}>
            <CluePanel
              title="Across"
              order={acrossOrder}
              activeWord={activeWord}
              revealed={revealed}
              onSelect={selectWord}
            />
            <div style={{ height: "2rem" }} />
            <CluePanel
              title="Down"
              order={downOrder}
              activeWord={activeWord}
              revealed={revealed}
              onSelect={selectWord}
            />
          </div>
        </div>

        <nav
          style={{
            marginTop: "clamp(4rem, 8svh, 6rem)",
            paddingTop: "2rem",
            borderTop: "1px solid hsl(30 10% 78%)",
            display: "flex",
            justifyContent: "space-between",
            gap: "1.5rem",
            flexWrap: "wrap",
          }}
        >
          <a href={`${base}/#what-stayed-with-you`} style={navLinkStyle}>
            ← Return to main thread
          </a>
          <a href={`${base}/#archive-unfinished`} style={navLinkStyle}>
            Continue to The Archive Is Unfinished →
          </a>
        </nav>
      </article>
    </div>
  );
}

function CluePanel({
  title,
  order,
  activeWord,
  revealed,
  onSelect,
}: {
  title: string;
  order: number[];
  activeWord: number;
  revealed: Set<number>;
  onSelect: (idx: number) => void;
}) {
  return (
    <section>
      <h2
        style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "0.78rem",
          letterSpacing: "0.24em",
          textTransform: "uppercase",
          color: "hsl(30 10% 38%)",
          margin: "0 0 0.9rem",
          paddingBottom: "0.5rem",
          borderBottom: "1px solid hsl(30 10% 70%)",
        }}
      >
        {title}
      </h2>
      <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {order.map((wi) => {
          const p = PLACEMENTS[wi];
          // Find the cell's number for this word's start
          const cellNum = startNumber(p.row, p.col);
          const isActive = wi === activeWord;
          const isRevealed = revealed.has(wi);
          return (
            <li key={wi}>
              <button
                type="button"
                className={`cw-clue ${isActive ? "is-active" : ""}`}
                onClick={() => onSelect(wi)}
                style={{ width: "100%", textAlign: "left" }}
              >
                <span className="cw-clue-num">{cellNum}.</span>
                <span>{p.clue}</span>
              </button>
              {isRevealed && p.explanation && (
                <p className="cw-clue-explanation">{p.explanation}</p>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

// Memoized number lookup
const NUMBER_BY_CELL: Map<string, number> = (() => {
  const m = new Map<string, number>();
  const sorted: { r: number; c: number }[] = [];
  PLACEMENTS.forEach((p) => {
    if (!sorted.some((s) => s.r === p.row && s.c === p.col)) {
      sorted.push({ r: p.row, c: p.col });
    }
  });
  sorted.sort((a, b) => a.r - b.r || a.c - b.c);
  sorted.forEach((s, i) => m.set(`${s.r},${s.c}`, i + 1));
  return m;
})();

function startNumber(r: number, c: number): number {
  return NUMBER_BY_CELL.get(`${r},${c}`) ?? 0;
}

const navLinkStyle: React.CSSProperties = {
  fontFamily: "'IBM Plex Sans', sans-serif",
  fontSize: "0.78rem",
  letterSpacing: "0.22em",
  textTransform: "uppercase",
  color: "hsl(30 10% 30%)",
  textDecoration: "underline",
  textDecorationThickness: "1px",
  textUnderlineOffset: "0.3em",
  textDecorationColor: "hsl(30 10% 30% / 0.45)",
};
