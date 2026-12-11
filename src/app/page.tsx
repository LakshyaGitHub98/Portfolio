import About from "@/sections/About";
import Contact from "@/sections/Contact";
import Engineering from "@/sections/Engineering";
import Experience from "@/sections/Experience";
import { FeaturedProject, MoreProjects } from "@/sections/Projects";
import Stack from "@/sections/Stack";
import Hero from "@/sections/Hero";
import Navbar from "@/components/Navbar";
import CommandBar from "@/components/CommandBar";
import SceneWrapper from "@/components/SceneWrapper";
import ScrollAnimations from "@/components/ScrollAnimations";
import DeepLinkEffect from "@/components/DeepLinkEffect";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" className="portfolio">
        <div className="story-grid" id="story">
          <Hero />
          <SceneWrapper />
          <FeaturedProject />
        </div>
        <MoreProjects />
        <Experience />
        <div className="engineering-chapter">
          <Engineering />
          <Stack />
        </div>
        <About />
        <Contact />
      </main>
      <CommandBar />
      <DeepLinkEffect />
      <ScrollAnimations />
    </>
  );
}
