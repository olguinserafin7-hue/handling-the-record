import { useEffect } from "react";
import HeroSection from "../components/HeroSection";
import StickyChapter from "../components/StickyChapter";
import LightChapter from "../components/LightChapter";
import SubthreadPortal from "../components/SubthreadPortal";
import HorizontalPullThread from "../components/HorizontalPullThread";
import MethodInterlude from "../components/MethodInterlude";
import HowToReadNote from "../components/HowToReadNote";
import SourcesSection from "../components/SourcesSection";
import ContributeSection from "../components/ContributeSection";
import AboutSection from "../components/AboutSection";
import { storyItems } from "../data/chapters";
import { subthreads } from "../data/subthreads";
import { restoreMainThreadPosition } from "../lib/scrollRestore";

export default function MainStoryPage() {
  const subthreadMap = Object.fromEntries(subthreads.map((s) => [s.slug, s]));

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    return restoreMainThreadPosition();
  }, []);

  return (
    <div id="main-story" style={{ background: "hsl(40 30% 94%)" }}>
      {/* Hero — full viewport, scroll past naturally */}
      <HeroSection />

      {/* Vertical scrollytelling spine, with occasional embedded
          horizontal "Pull this thread" modules */}
      {storyItems.map((item, idx) => {
        if (item.kind === "chapter") {
          if (item.data.theme === "dark-sticky") {
            return <StickyChapter key={item.data.id} chapter={item.data} />;
          }
          return <LightChapter key={item.data.id} chapter={item.data} />;
        }

        if (item.kind === "pullThread") {
          return (
            <HorizontalPullThread
              key={`pull-${item.slug}`}
              slug={item.slug}
            />
          );
        }

        if (item.kind === "howToRead") {
          return <HowToReadNote key={`howto-${idx}`} />;
        }

        if (item.kind === "interlude") {
          return (
            <MethodInterlude key={`interlude-${idx}`} {...item.data} />
          );
        }

        if (item.kind === "portal") {
          const subthread = subthreadMap[item.slug];
          if (!subthread) return null;
          return (
            <SubthreadPortal
              key={`portal-${item.slug}-${idx}`}
              slug={item.slug}
              subthread={subthread}
            />
          );
        }

        return null;
      })}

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
