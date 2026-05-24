import HeroSection from "../components/HeroSection";
import ScrollyScene from "../components/ScrollyScene";
import EssayPortal from "../components/EssayPortal";
import SourcesSection from "../components/SourcesSection";
import ContributeSection from "../components/ContributeSection";
import AboutSection from "../components/AboutSection";
import { storyScenes } from "../data/scrollyScenes";
import { essays } from "../data/essays";

export default function MainStoryPage() {
  const essayMap = Object.fromEntries(essays.map((e) => [e.slug, e]));

  return (
    <div style={{ background: "hsl(40 30% 94%)" }}>
      {/* ── Story scroll container ── */}
      <div
        id="story-scroll"
        style={{
          height: "100svh",
          overflowY: "scroll",
          overflowX: "hidden",
          scrollSnapType: "y mandatory",
          scrollBehavior: "smooth",
          scrollbarWidth: "none",
        }}
      >
        {/* Hero — first snap point */}
        <HeroSection />

        {/* Story scenes + essay portals */}
        {storyScenes.map((scene) => {
          if (
            scene.type === "portal" &&
            scene.essaySlug &&
            essayMap[scene.essaySlug]
          ) {
            return (
              <EssayPortal
                key={scene.id}
                essay={essayMap[scene.essaySlug]}
              />
            );
          }
          return <ScrollyScene key={scene.id} scene={scene} />;
        })}
      </div>

      {/* ── Appendix — normal scroll below story ── */}
      <div style={{ background: "hsl(40 30% 94%)" }}>
        <SourcesSection />
        <ContributeSection />
        <AboutSection />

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
    </div>
  );
}
