import { Link, useLocation } from "wouter";

export default function Nav() {
  const [location] = useLocation();

  // Hide global nav on essay pages — they have their own mini-header
  const isEssayPage =
    location.startsWith("/essays/") || location === "/essays";
  if (isEssayPage) return null;

  const isMainPage = location === "/" || location === "";

  const handleStoryScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    if (targetId === "story") {
      document.getElementById("story-scroll")?.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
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
          onClick={(e) => handleStoryScroll(e, "story")}
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "0.88rem",
            fontStyle: "italic",
            letterSpacing: "0.01em",
            color: "#e8e0d0",
            textDecoration: "none",
          }}
        >
          Handling the Record
        </a>
      ) : (
        <Link href="/">
          <span
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "0.88rem",
              fontStyle: "italic",
              letterSpacing: "0.01em",
              color: "#e8e0d0",
              cursor: "pointer",
            }}
          >
            Handling the Record
          </span>
        </Link>
      )}

      {/* Nav links */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "clamp(1rem, 2.5vw, 2rem)",
        }}
      >
        {/* Main Story */}
        {isMainPage ? (
          <a
            href="#story"
            onClick={(e) => handleStoryScroll(e, "story")}
            data-testid="nav-link-story"
            style={linkStyle}
          >
            Main Story
          </a>
        ) : (
          <Link href="/">
            <span data-testid="nav-link-story" style={{ ...linkStyle, cursor: "pointer" }}>
              Main Story
            </span>
          </Link>
        )}

        {/* Essays — always router link */}
        <Link href="/essays">
          <span data-testid="nav-link-essays" style={{ ...linkStyle, cursor: "pointer" }}>
            Essays
          </span>
        </Link>

        {/* Appendix links — scroll on main page, navigate on other pages */}
        {isMainPage ? (
          <>
            <a
              href="#sources"
              onClick={(e) => handleStoryScroll(e, "sources")}
              data-testid="nav-link-sources"
              style={linkStyle}
            >
              Sources
            </a>
            <a
              href="#contribute"
              onClick={(e) => handleStoryScroll(e, "contribute")}
              data-testid="nav-link-contribute"
              style={linkStyle}
            >
              Contribute
            </a>
            <a
              href="#about"
              onClick={(e) => handleStoryScroll(e, "about")}
              data-testid="nav-link-about"
              style={linkStyle}
            >
              About
            </a>
          </>
        ) : (
          <>
            <Link href="/">
              <span data-testid="nav-link-sources" style={{ ...linkStyle, cursor: "pointer" }}>
                Sources
              </span>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

const linkStyle: React.CSSProperties = {
  fontFamily: "'IBM Plex Sans', sans-serif",
  fontSize: "0.62rem",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "rgba(216, 209, 196, 0.72)",
  textDecoration: "none",
};
