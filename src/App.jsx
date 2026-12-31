import { useCallback, useState } from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShowcaseCollage from './components/ShowcaseCollage';
import StatementSection from './components/StatementSection';
import ProcessSection from './components/ProcessSection';
import Projects from './components/Projects';
import Skills from './components/Skills';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const handleSelectProject = useCallback((project) => {
    if (project?.liveUrl) {
      window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setSelectedProject(project);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        {/* Top Scroll Progress Indicator */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="no-print fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-lime"
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-surface"
        >
          Skip to main content
        </a>

        <Preloader onComplete={handlePreloaderComplete} />
        <CustomCursor />
        <Navbar />

        <main id="main-content">
          <Hero ready={preloaderDone} />
          <ShowcaseCollage onSelectProject={handleSelectProject} />
          <StatementSection />
          <ProcessSection />
          <Projects onSelectProject={handleSelectProject} />
          <Skills />
          <About />
          <Contact />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
