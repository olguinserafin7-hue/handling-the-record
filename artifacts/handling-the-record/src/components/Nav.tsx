import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Story", href: "#story" },
    { label: "Threads", href: "#threads" },
    { label: "Sources", href: "#sources" },
    { label: "Contribute", href: "#contribute" },
    { label: "About", href: "#about" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 h-[52px] flex items-center justify-between px-6 md:px-10 bg-background border-b border-border transition-shadow duration-300"
      style={{ boxShadow: scrolled ? "0 1px 12px rgba(30,20,10,0.10)" : "none" }}
    >
      <a
        href="#story"
        className="font-label text-sm italic"
        style={{ fontFamily: "'Playfair Display', Georgia, serif", letterSpacing: "0.01em" }}
      >
        Handling the Record
      </a>

      <div className="hidden md:flex items-center gap-6">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            data-testid={`nav-link-${link.label.toLowerCase()}`}
            className="font-label text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
            style={{ fontFamily: "'IBM Plex Sans', sans-serif", letterSpacing: "0.08em" }}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Mobile: simple hamburger placeholder */}
      <div className="flex md:hidden gap-4">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            data-testid={`nav-link-mobile-${link.label.toLowerCase()}`}
            className="font-label text-[10px] text-muted-foreground hover:text-foreground transition-colors"
            style={{ fontFamily: "'IBM Plex Sans', sans-serif", letterSpacing: "0.06em" }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
