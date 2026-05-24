import { Link, useLocation } from "wouter";

export default function Nav() {
  const [location] = useLocation();

  const isSubthreadPage =
    location.startsWith("/subthreads/") || location === "/subthreads";
  if (isSubthreadPage) return null;

  const isMainPage = location === "/" || location === "";

  const scrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else if (targetId === "story") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        height: "52px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 clamp(1.2rem, 3vw, 2.5rem)",
        background: "rgba(10, 8, 5, 0.55)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Logo */}
      {isMainPage ? (
        <a
          href="#story"
          onClick={(e) => scrollTo(e, "story")}
          style={logoStyle}
        >
          Handling the Record
        </a>
      ) : (
        <Link href="/">
          <span style={{ ...logoStyle, cursor: "pointer" }}>
            Handling the Record
          </span>
        </Link>
      )}

      {/* Nav links */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "clamp(0.8rem, 2vw, 1.8rem)",
        }}
      >
        {isMainPage ? (
          <a href="#story" onClick={(e) => scrollTo(e, "story")} style={linkStyle}>
            Main Thread
          </a>
        ) : (
          <Link href="/">
            <span style={{ ...linkStyle, cursor: "pointer" }}>Main Thread</span>
          </Link>
        )}

        <Link href="/subthreads">
          <span style={{ ...linkStyle, cursor: "pointer" }}>Subthreads</span>
        </Link>

        {isMainPage ? (
          <>
            <a
              href="#sources"
              onClick={(e) => scrollTo(e, "sources")}
              style={linkStyle}
            >
              Sources
            </a>
            <a
              href="#contribute"
              onClick={(e) => scrollTo(e, "contribute")}
              style={linkStyle}
            >
              Contribute
            </a>
            <a
              href="#about"
              onClick={(e) => scrollTo(e, "about")}
              style={linkStyle}
            >
              About
            </a>
          </>
        ) : (
          <Link href="/">
            <span style={{ ...linkStyle, cursor: "pointer" }}>Sources</span>
          </Link>
        )}
      </div>
    </nav>
  );
}

const logoStyle: React.CSSProperties = {
  fontFamily: "'Playfair Display', Georgia, serif",
  fontSize: "0.88rem",
  fontStyle: "italic",
  letterSpacing: "0.01em",
  color: "#e8e0d0",
  textDecoration: "none",
};

const linkStyle: React.CSSProperties = {
  fontFamily: "'IBM Plex Sans', sans-serif",
  fontSize: "0.62rem",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "rgba(216, 209, 196, 0.72)",
  textDecoration: "none",
};
