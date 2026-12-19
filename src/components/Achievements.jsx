import { motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  BookOpen,
  Database,
  GraduationCap,
  Layers,
  Star,
  Terminal,
} from 'lucide-react';
import { achievements } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const iconMap = {
  Award,
  BadgeCheck,
  BookOpen,
  Database,
  GraduationCap,
  Layers,
  Star,
  Terminal,
};

export function Achievements() {
  return (
    <section id="achievements" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements & Certifications"
          title="Milestones & verified credentials"
          subtitle="Consistent academic performance, algorithmic problem-solving, and industry-recognized technical certifications."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, idx) => {
            const Icon = iconMap[item.iconName] || Award;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="glass-card group flex items-start gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-500/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/15 to-amber-500/20 text-orange-600 ring-1 ring-orange-500/25 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-teal-700">
                    {item.category}
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold text-[#0f292e] sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#3b5960]">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
