import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Layout, Server, Wrench } from 'lucide-react';
import { skillCategories } from '../data/skills';
import { SectionHeading } from './SectionHeading';

const iconMap = {
  Code2,
  Layout,
  Server,
  Database,
  Cpu,
  Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & technologies I build with"
          subtitle="A focused stack spanning backend engineering, modern frontend interfaces, databases, and core computer science."
        />

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.iconName] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass-card group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/40 sm:p-6"
              >
                <div className="mb-4 flex items-center gap-3 sm:mb-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500/20 to-emerald-500/20 text-teal-700 ring-1 ring-teal-500/30 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-[var(--font-display)] text-base font-bold text-[#0f292e] sm:text-lg">
                    {category.title}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-teal-700/15 bg-white/80 px-2.5 py-1.5 font-mono text-xs font-medium text-[#1e434a] shadow-xs transition-colors group-hover:border-teal-600/30 sm:px-3"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
