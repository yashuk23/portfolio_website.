import { Suspense, lazy, useMemo } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { About } from './components/About';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Skills } from './components/Skills';
import { navItems } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';

const Experience = lazy(() =>
  import('./components/Experience').then((m) => ({ default: m.Experience }))
);
const Projects = lazy(() =>
  import('./components/Projects').then((m) => ({ default: m.Projects }))
);
const Achievements = lazy(() =>
  import('./components/Achievements').then((m) => ({ default: m.Achievements }))
);
const Education = lazy(() =>
  import('./components/Education').then((m) => ({ default: m.Education }))
);
const Contact = lazy(() =>
  import('./components/Contact').then((m) => ({ default: m.Contact }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);

export default function App() {
  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-transparent text-[#0f292e]">
          <Navbar activeSection={activeSection} />
          <main>
            <Hero />
            <About />
            <Skills />
            <Suspense fallback={null}>
              <Experience />
              <Projects />
              <Achievements />
              <Education />
              <Contact />
            </Suspense>
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
