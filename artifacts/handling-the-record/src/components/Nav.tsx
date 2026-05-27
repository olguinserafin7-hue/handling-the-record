import { Link, useLocation } from "wouter";

export default function Nav() {
  const [location] = useLocation();

  const isSubthreadPage =
    location.startsWith("/subthreads/") || location === "/subthreads";
  if (isSubthreadPage) return null;

  const isMainPage = location === "/" || location === "";

  const scrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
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
    <nav style={headerStyle}>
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
        <Link href="/" style={logoStyle}>
          Handling the Record
        </Link>
      )}

      {/* Nav links — single flex row, vertically centered, identical styling */}
      <div style={navListStyle}>
        {isMainPage ? (
          <a
            href="#story"
            onClick={(e) => scrollTo(e, "story")}
            className="eyebrow"
            style={linkStyle}
            onMouseEnter={onHoverEnter}
            onMouseLeave={onHoverLeave}
          >
            Main Thread
          </a>
        ) : (
          <Link href="/" className="eyebrow" style={linkStyle}>
            Main Thread
          </Link>
        )}

        <Link
          href="/subthreads"
          className="eyebrow"
          style={linkStyle}
          onMouseEnter={onHoverEnter}
          onMouseLeave={onHoverLeave}
        >
          Subthreads
        </Link>

        {isMainPage && (
          <>
            <a
              href="#sources"
              onClick={(e) => scrollTo(e, "sources")}
              className="eyebrow"
              style={linkStyle}
              onMouseEnter={onHoverEnter}
              onMouseLeave={onHoverLeave}
            >
              Sources
            </a>
            <a
              href="#contribute"
              onClick={(e) => scrollTo(e, "contribute")}
              className="eyebrow"
              style={linkStyle}
              onMouseEnter={onHoverEnter}
              onMouseLeave={onHoverLeave}
            >
              Contribute
            </a>
            <a
              href="#about"
              onClick={(e) => scrollTo(e, "about")}
              className="eyebrow"
              style={linkStyle}
              onMouseEnter={onHoverEnter}
              onMouseLeave={onHoverLeave}
            >
              About
            </a>
          </>
        )}
      </div>
    </nav>
  );
}

const onHoverEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
  (e.currentTarget as HTMLAnchorElement).style.color =
    "rgba(245, 239, 229, 1)";
};
const onHoverLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
  (e.currentTarget as HTMLAnchorElement).style.color =
    "rgba(216, 209, 196, 0.72)";
};

const headerStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  zIndex: 50,
  height: "60px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 clamp(1.2rem, 3vw, 2.5rem)",
  background: "rgba(10, 8, 5, 0.55)",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  borderBottom: "1px solid rgba(255,255,255,0.06)",
  boxSizing: "border-box",
};

const logoStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  height: "100%",
  lineHeight: 1,
  fontFamily: "'Cormorant Garamond', Georgia, serif",
  fontSize: "0.92rem",
  fontStyle: "italic",
  letterSpacing: "0.01em",
  color: "#e8e0d0",
  textDecoration: "none",
  cursor: "pointer",
  margin: 0,
  padding: 0,
};

const navListStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  height: "100%",
  gap: "clamp(1.5rem, 2.8vw, 3rem)",
};

const linkStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  height: "100%",
  margin: 0,
  padding: 0,
  fontSize: "clamp(0.72rem, 0.78vw, 0.85rem)",
  letterSpacing: "0.22em",
  color: "rgba(216, 209, 196, 0.72)",
  textDecoration: "none",
  cursor: "pointer",
  transition: "color 160ms ease",
};
