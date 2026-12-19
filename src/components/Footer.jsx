import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="border-t border-teal-700/15 bg-[#dfeee9] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p className="text-xs font-medium text-[#3b5960] sm:text-sm">
            &copy; {new Date().getFullYear()} {personalInfo.name}. Built with React,
            Vite &amp; Tailwind CSS.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-teal-700/15 bg-white/80 p-2 text-[#1e434a] shadow-xs transition-colors hover:border-teal-600/45 hover:text-teal-700"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-teal-700/15 bg-white/80 p-2 text-[#1e434a] shadow-xs transition-colors hover:border-teal-600/45 hover:text-teal-700"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="rounded-lg border border-teal-700/15 bg-white/80 p-2 text-[#1e434a] shadow-xs transition-colors hover:border-teal-600/45 hover:text-orange-600"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed right-4 bottom-4 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-teal-700/20 bg-white/90 text-teal-800 shadow-lg backdrop-blur-md transition-colors hover:bg-teal-600 hover:text-white sm:right-6 sm:bottom-6"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
