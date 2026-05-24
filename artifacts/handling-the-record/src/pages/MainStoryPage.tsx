import { useEffect } from "react";
import HeroSection from "../components/HeroSection";
import HorizontalMainSpine from "../components/HorizontalMainSpine";
import SourcesSection from "../components/SourcesSection";
import ContributeSection from "../components/ContributeSection";
import AboutSection from "../components/AboutSection";

export default function MainStoryPage() {
  // Restore scroll position only when explicitly returning from a subthread.
  // Images load asynchronously so the document height grows over time — keep
  // re-asserting the target until the page is tall enough or we give up.
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    const shouldRestore = sessionStorage.getItem("returnToMain");
    const savedY = sessionStorage.getItem("mainScrollY");
    if (shouldRestore !== "true" || !savedY) return;

    sessionStorage.removeItem("returnToMain");
    sessionStorage.removeItem("mainScrollY");

    const target = Number(savedY);
    const start = performance.now();
    const TIMEOUT_MS = 4000;

    let rafId = 0;
    const tick = () => {
      const maxY =
        document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({ top: target, left: 0, behavior: "auto" });
      const elapsed = performance.now() - start;
      const reachedTarget = maxY >= target - 2;
      const landed = Math.abs(window.scrollY - target) <= 2;
      if ((reachedTarget && landed) || elapsed > TIMEOUT_MS) return;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      id="main-story"
      style={{ background: "hsl(40 30% 94%)" }}
    >
      {/* Hero — full viewport, scroll past naturally */}
      <HeroSection />

      {/* Horizontal main spine — pinned section that translates vertical scroll
          into horizontal panel movement (falls back to vertical stack on mobile) */}
      <HorizontalMainSpine />

      {/* Appendix sections */}
      <div id="sources">
        <SourcesSection />
      </div>
      <div id="contribute">
        <ContributeSection />
      </div>
      <div id="about">
        <AboutSection />
      </div>

      <footer
        style={{
          borderTop: "1px solid hsl(30 10% 82%)",
          padding: "2rem 0",
          textAlign: "center",
          background: "hsl(40 25% 93%)",
        }}
      >
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.65rem",
            color: "hsl(30 10% 52%)",
            letterSpacing: "0.08em",
          }}
        >
          Handling the Record &nbsp;—&nbsp; UCLA Urban Humanities &nbsp;—&nbsp;{" "}
          {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
