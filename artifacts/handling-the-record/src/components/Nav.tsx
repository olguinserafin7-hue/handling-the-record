import { useRef, useEffect, useState } from "react";

export default function Nav() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const container = document.getElementById("story-scroll");
    if (!container) return;

    const onScroll = () => {
      // Approximate: first ~2 scenes are dark, then light, alternating.
      // Simple heuristic: always slightly visible backdrop.
      setDarkMode(container.scrollTop < container.clientHeight * 0.5);
    };

    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");

    // Sources, contribute, about are outside the story scroll container
    const outsideIds = ["sources", "contribute", "about"];
    if (outsideIds.includes(id)) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    // Inside story scroll container
    const container = document.getElementById("story-scroll");
    if (!container) return;

    if (id === "story") {
      container.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Find the element and scroll to it within the container
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const links = [
    { label: "Story",      href: "#story" },
    { label: "Threads",    href: "#thread-land-claims" },
    { label: "Sources",    href: "#sources" },
    { label: "Contribute", href: "#contribute" },
    { label: "About",      href: "#about" },
  ];

  const navBg = darkMode
    ? "rgba(10, 8, 5, 0.55)"
    : "rgba(245, 240, 232, 0.88)";
  const navTextColor = darkMode ? "rgba(216, 209, 196, 0.72)" : "hsl(30 10% 40%)";
  const logoColor = darkMode ? "#e8e0d0" : "hsl(30 10% 18%)";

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
        background: navBg,
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderBottom: darkMode
          ? "1px solid rgba(255,255,255,0.06)"
          : "1px solid rgba(30,20,10,0.08)",
        transition: "background 0.4s ease, border-color 0.4s ease",
      }}
    >
      <a
        href="#story"
        onClick={(e) => handleNavClick(e, "#story")}
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "0.88rem",
          fontStyle: "italic",
          letterSpacing: "0.01em",
          color: logoColor,
          textDecoration: "none",
          transition: "color 0.4s ease",
        }}
      >
        Handling the Record
      </a>

      <div style={{ display: "flex", alignItems: "center", gap: "clamp(1rem, 2.5vw, 2rem)" }}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            data-testid={`nav-link-${link.label.toLowerCase()}`}
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "0.65rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: navTextColor,
              textDecoration: "none",
              transition: "color 0.3s ease",
            }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
