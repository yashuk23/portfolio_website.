import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { education } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="education" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation"
          subtitle="Focused on computer engineering principles, software architecture, and problem-solving."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-teal-700/15 pb-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-emerald-500 text-white shadow-md shadow-teal-600/20">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-[var(--font-display)] text-lg font-bold text-[#0f292e] sm:text-2xl">
                  {education.institution}
                </h3>
                <p className="mt-1 text-sm text-[#3b5960] sm:text-base">
                  {education.degree} in{' '}
                  <span className="font-semibold text-teal-700">
                    {education.branch}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span className="inline-flex items-center gap-2 rounded-lg border border-teal-700/15 bg-white/85 px-3 py-1.5 font-mono text-xs font-medium text-[#1e434a]">
                <Calendar className="h-3.5 w-3.5 text-orange-500" />
                {education.duration}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 px-3 py-1.5 font-mono text-xs font-bold text-white shadow-xs">
                CGPA: {education.cgpa}
              </span>
            </div>
          </div>

          <ul className="mt-6 space-y-3">
            {education.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-[#2c4a52] sm:text-base"
              >
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
