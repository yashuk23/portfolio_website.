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
          {achievements.map((item) => {
            const Icon = iconMap[item.iconName] || Award;
            return (
              <div
                key={item.id}
                className="glass-card group flex items-start gap-4 rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-teal-500/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/15 to-amber-500/20 text-orange-600 ring-1 ring-orange-500/25 transition-transform duration-200 group-hover:scale-105">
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
