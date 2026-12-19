import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  return (
    <section id="experience" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional training & internships"
          subtitle="Hands-on experience across backend database systems and responsive frontend interfaces."
        />

        <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-3.5 before:w-0.5 before:bg-gradient-to-b before:from-teal-500 before:via-emerald-400 before:to-orange-400/40 sm:space-y-8 md:before:left-6">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-10 sm:pl-12 md:pl-16"
            >
              {/* Timeline Node */}
              <div
                aria-hidden="true"
                className="absolute top-6 left-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-teal-600 bg-[#e8f3f0] md:left-4"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              </div>

              <div className="glass-card rounded-2xl p-5 transition-all duration-300 hover:border-teal-500/40 sm:p-7">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-2 text-teal-700">
                      <Briefcase className="h-4 w-4 shrink-0" />
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                        {exp.role}
                      </span>
                    </div>
                    <h3 className="mt-1 font-[var(--font-display)] text-lg font-bold text-[#0f292e] sm:text-2xl">
                      {exp.company}
                    </h3>
                  </div>

                  <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-teal-700/15 bg-white/80 px-3 py-1.5 font-mono text-xs font-medium text-[#1e434a] shadow-xs">
                    <Calendar className="h-3.5 w-3.5 text-orange-500" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#3b5960] sm:text-base">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-teal-700/15 bg-white/80 px-2.5 py-1 font-mono text-xs font-medium text-[#1e434a]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
