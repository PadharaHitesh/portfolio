import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Ticker } from "@/components/Ticker";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Terminal } from "@/components/Terminal";
import { Architecture } from "@/components/Architecture";
import { Skills } from "@/components/Skills";
import { Journal } from "@/components/Journal";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { PageMotion } from "@/components/PageMotion";
import { hasResume } from "@/lib/resume";
import { hasTalkPoster, hasTalkVideo } from "@/lib/media";

export default function Home() {
  const resume = hasResume();
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero hasResume={resume} talk={{ video: hasTalkVideo(), poster: hasTalkPoster() }} />
        <Ticker items={["Hitesh Padhara", "Senior Backend / Full Stack Engineer", "AdTech", "OTT", "SSAI", "MCP"]} />
        <About />
        <Experience />
        <Projects />
        <Terminal />
        <Architecture />
        <Skills />
        <Journal />
        <Contact hasResume={resume} />
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
