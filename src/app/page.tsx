import { TechMarquee } from "@/components/common/TechMarquee";
import { ClientEffects } from "@/components/effects/ClientEffects";
import { FloatingElements } from "@/components/effects/FloatingElements";
import { LoadingScreen } from "@/components/effects/LoadingScreen";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";

export default function Home() {
  return (
    <>
      {/* Overlays & ambience (heavy effects lazy-load inside ClientEffects) */}
      <LoadingScreen />
      <ScrollProgress />
      <FloatingElements />
      <ClientEffects />

      {/* Chrome */}
      <Navbar />

      {/* Content */}
      {/* Section order: Hero → About → Services → Projects → Experience → Skills → Contact */}
      <main id="main">
        <Hero />
        <TechMarquee />
        <About />
        <Services />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
