import Nav from "./components/Nav";
import HeroSection from "./components/HeroSection";
import ScrollyScene from "./components/ScrollyScene";
import SideThread from "./components/SideThread";
import SourcesSection from "./components/SourcesSection";
import ContributeSection from "./components/ContributeSection";
import AboutSection from "./components/AboutSection";
import { storyScenes } from "./data/scrollyScenes";
import { sideThreads } from "./data/sideThreads";

function App() {
  const threadMap = Object.fromEntries(sideThreads.map((t) => [t.id, t]));

  return (
    <div style={{ background: "hsl(40 30% 94%)" }}>
      <Nav />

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

        {/* Story scenes + side threads */}
        {storyScenes.map((scene) => {
          if (
            scene.type === "thread" &&
            scene.threadId &&
            threadMap[scene.threadId]
          ) {
            return (
              <SideThread
                key={scene.id}
                thread={threadMap[scene.threadId]}
              />
            );
          }
          return <ScrollyScene key={scene.id} scene={scene} />;
        })}
      </div>

      {/* ── Appendix — normal document flow below story ── */}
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

export default App;
