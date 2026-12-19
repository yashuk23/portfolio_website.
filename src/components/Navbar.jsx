import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navItems, personalInfo } from '../data/portfolioData';

export function Navbar({ activeSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const wasOpen = isOpen;
    setIsOpen(false);

    const scrollToTarget = () => {
      const target = document.getElementById(id);
      if (!target) return;
      const navOffset = 72;
      const top =
        target.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: 'smooth',
      });
    };

    if (wasOpen) {
      setTimeout(scrollToTarget, 80);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-teal-700/15 bg-[#e8f3f0]/92 backdrop-blur-md shadow-[0_8px_28px_rgba(15,41,46,0.08)]'
          : 'bg-[#e8f3f0]/60 backdrop-blur-sm'
      }`}
    >
      {/* Top Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[3px] w-full origin-left bg-gradient-to-r from-teal-500 via-emerald-400 to-orange-500"
      />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="group flex items-center gap-2.5 text-sm font-bold tracking-tight text-[#0f292e]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-emerald-500 font-mono text-xs font-bold text-white shadow-sm shadow-teal-600/25 transition-transform group-hover:scale-105">
            YK
          </span>
          <span className="truncate font-[var(--font-display)] text-base">
            {personalInfo.name}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'font-semibold text-teal-900'
                      : 'text-[#3b5960] hover:text-teal-800'
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-0 -z-10 rounded-lg border border-teal-500/25 bg-white/90 shadow-xs" />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-teal-700/20 bg-white/85 text-[#0f292e] shadow-xs transition-colors hover:border-teal-600/40 hover:bg-white lg:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden border-b border-teal-700/15 bg-[#eef7f5]/98 lg:hidden"
          >
            <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-1.5 px-4 py-4 sm:px-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-teal-500/30 bg-white text-teal-800 shadow-xs'
                          : 'border border-transparent text-[#3b5960] hover:bg-white/70 hover:text-[#0f292e]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
