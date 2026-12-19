import { useEffect, useRef, useState } from 'react';
import { aboutStats } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function AnimatedStat({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const [displayValue, setDisplayValue] = useState(value.toFixed(decimals));

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    let rafId;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const duration = 700;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue((value * eased).toFixed(decimals));
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setDisplayValue(value.toFixed(decimals));
          }
        };

        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, decimals]);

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
          <div className="glass-card space-y-4 rounded-2xl p-6 sm:space-y-5 sm:p-8 lg:col-span-7">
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
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-5">
            {aboutStats.map((stat) => (
              <div
                key={stat.id}
                className="glass-card group rounded-2xl p-4 transition-transform duration-200 hover:-translate-y-0.5 hover:border-teal-500/40 sm:p-5"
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
                <div className="mt-3 h-1 w-8 rounded-full bg-gradient-to-r from-teal-500 to-orange-500 transition-all duration-200 group-hover:w-14" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
