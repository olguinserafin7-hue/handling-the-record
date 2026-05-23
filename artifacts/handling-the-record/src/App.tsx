import Nav from "./components/Nav";
import HeroSection from "./components/HeroSection";
import ChapterSection from "./components/ChapterSection";
import SideThread from "./components/SideThread";
import SourcesSection from "./components/SourcesSection";
import ContributeSection from "./components/ContributeSection";
import AboutSection from "./components/AboutSection";
import { chapters } from "./data/chapters";
import { sideThreads } from "./data/sideThreads";

function App() {
  const threadMap = Object.fromEntries(sideThreads.map((t) => [t.id, t]));

  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <main>
        <HeroSection />

        <div className="pt-4">
          {chapters.map((chapter) => (
            <div key={chapter.id}>
              <ChapterSection chapter={chapter} />
              {chapter.sideThreadAfter && threadMap[chapter.sideThreadAfter] && (
                <SideThread thread={threadMap[chapter.sideThreadAfter]} />
              )}
            </div>
          ))}
        </div>

        <SourcesSection />
        <ContributeSection />
        <AboutSection />
      </main>

      <footer
        className="border-t border-border py-8 text-center"
        style={{ background: "hsl(40 25% 93%)" }}
      >
        <p
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.68rem",
            color: "hsl(30 10% 52%)",
            letterSpacing: "0.08em",
          }}
        >
          Handling the Record &nbsp;&mdash;&nbsp; UCLA Urban Humanities &nbsp;&mdash;&nbsp; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

export default App;
