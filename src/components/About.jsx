import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { aboutStats } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function AnimatedStat({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    prefersReducedMotion ? value.toFixed(decimals) : (0).toFixed(decimals)
  );

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplayValue(value.toFixed(decimals));
      return;
    }

    let rafId;
    const duration = 900;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;
      setDisplayValue(current.toFixed(decimals));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value.toFixed(decimals));
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, decimals, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering with clarity and purpose"
          subtitle="Strong computer science fundamentals paired with practical full-stack execution."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="glass-card space-y-4 rounded-2xl p-6 sm:space-y-5 sm:p-8 lg:col-span-7"
          >
            <p className="text-sm leading-relaxed text-[#0f292e] sm:text-base">
              I&apos;m <span className="font-bold text-teal-800">Yash Kanawade</span>,
              currently pursuing a Bachelor of Engineering in Computer Engineering at{' '}
              <span className="font-semibold text-teal-700">
                Amrutvahini College of Engineering, Sangamner
              </span>
              .
            </p>
            <p className="text-sm leading-relaxed text-[#3b5960] sm:text-base">
              I have a strong foundation in Java, C++, Data Structures and Algorithms,
              and full-stack web development using the MERN stack.
            </p>
            <p className="text-sm leading-relaxed text-[#3b5960] sm:text-base">
              I enjoy developing practical applications, exploring new technologies and
              continuously improving my problem-solving skills.
            </p>
            <p className="text-sm font-medium leading-relaxed text-[#0f292e] sm:text-base">
              I&apos;m actively looking for software development internship and
              entry-level opportunities where I can contribute, learn and grow as an
              engineer.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-5">
            {aboutStats.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card group rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/40 sm:p-5"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-teal-700 sm:text-xs">
                  {stat.label}
                </p>
                <p className="mt-2.5 font-[var(--font-display)] text-xl font-bold tracking-tight text-[#0f292e] sm:mt-3 sm:text-2xl md:text-3xl">
                  <AnimatedStat
                    value={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />
                </p>
                <div className="mt-3 h-1 w-8 rounded-full bg-gradient-to-r from-teal-500 to-orange-500 transition-all duration-300 group-hover:w-14" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
