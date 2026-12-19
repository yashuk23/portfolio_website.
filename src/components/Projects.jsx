import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  Github,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { projects } from '../data/projects';
import { SectionHeading } from './SectionHeading';

const filterOptions = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full Stack Web' },
  { id: 'ml', label: 'ML & Mobile' },
];

function ProjectVisual({ project }) {
  const domainLabel = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : 'mobile-app-preview';

  if (project.image) {
    return (
      <div className="overflow-hidden rounded-xl border border-teal-700/20 bg-[#0f292e] shadow-md">
        {/* Clean Browser / Device Frame Chrome */}
        <div className="flex items-center justify-between border-b border-teal-200/15 bg-[#0a1f24] px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <span className="max-w-[70%] truncate rounded-md bg-[#163840] px-2.5 py-0.5 font-mono text-[10px] text-teal-200/90">
            {domainLabel}
          </span>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0f292e]">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
              project.imageFit === 'contain'
                ? 'object-contain p-1.5'
                : 'object-cover object-top'
            }`}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-teal-700/20 bg-[#0f292e] p-4 text-white sm:p-5">
      <div className="flex items-center gap-1.5">
        <Layers className="h-4 w-4 text-teal-300" />
        <span className="font-mono text-xs text-teal-200">{project.category}</span>
      </div>
    </div>
  );
}

function ProjectActions({ project, onOpenDetails }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-teal-600/20 transition-all hover:brightness-110"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>Live Demo</span>
        </a>
      ) : (
        <span className="inline-flex items-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 px-4 py-2.5 text-xs font-semibold text-orange-700">
          <Clock className="h-3.5 w-3.5" />
          <span>Demo Coming Soon</span>
        </span>
      )}

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-teal-700/20 bg-white/85 px-4 py-2.5 text-xs font-semibold text-[#0f292e] shadow-2xs transition-all hover:border-teal-600/45 hover:bg-white"
        >
          <Github className="h-3.5 w-3.5 text-teal-700" />
          <span>GitHub</span>
        </a>
      )}

      <button
        type="button"
        onClick={() => onOpenDetails(project)}
        className="inline-flex items-center gap-2 rounded-xl border border-teal-700/15 bg-white/65 px-4 py-2.5 text-xs font-semibold text-[#2c4a52] transition-colors hover:border-orange-500/40 hover:bg-white hover:text-[#0f292e]"
      >
        <Eye className="h-3.5 w-3.5 text-orange-500" />
        <span>View Details</span>
      </button>
    </div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'ml') return p.category.toLowerCase().includes('machine learning');
    return !p.category.toLowerCase().includes('machine learning');
  });

  const featuredProject =
    activeFilter === 'all'
      ? filteredProjects.find((p) => p.featured) || filteredProjects[0]
      : null;
  const gridProjects = featuredProject
    ? filteredProjects.filter((p) => p.id !== featuredProject.id)
    : filteredProjects;

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Real-world applications I've engineered"
            subtitle="Full-stack web platforms, role-based systems, and data-driven applications built with clean architecture."
          />

          {/* Interactive Category Filter Pills */}
          <div className="mb-10 flex flex-wrap gap-2 md:mb-14">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setActiveFilter(opt.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  activeFilter === opt.id
                    ? 'bg-gradient-to-r from-teal-600 to-emerald-500 text-white shadow-sm shadow-teal-600/20'
                    : 'border border-teal-700/15 bg-white/75 text-[#2c4a52] hover:bg-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Prominent Project Card */}
        {featuredProject && (
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="glass-card group mb-6 rounded-2xl border-teal-500/35 p-5 transition-all duration-300 hover:border-teal-500/60 sm:mb-8 sm:p-8"
          >
            <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-6">
                <ProjectVisual project={featuredProject} />
              </div>

              <div className="lg:col-span-6">
                <div className="mb-3 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-3 py-1 font-mono text-[11px] font-semibold text-white shadow-2xs">
                    <Sparkles className="h-3 w-3" />
                    Featured Project
                  </span>
                  <span className="font-mono text-xs font-medium text-teal-700">
                    {featuredProject.category}
                  </span>
                </div>

                <h3 className="font-[var(--font-display)] text-xl font-bold tracking-tight text-[#0f292e] sm:text-2xl md:text-3xl">
                  {featuredProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#3b5960] sm:text-base">
                  {featuredProject.description}
                </p>

                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {featuredProject.features.slice(0, 4).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-xs font-medium text-[#1e434a]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {featuredProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-teal-700/15 bg-white/85 px-2.5 py-1 font-mono text-xs font-medium text-[#1e434a]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ProjectActions
                  project={featuredProject}
                  onOpenDetails={setSelectedProject}
                />
              </div>
            </div>
          </motion.article>
        )}

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {gridProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="glass-card group flex flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/45 sm:p-6"
            >
              <div>
                <ProjectVisual project={project} />

                <p className="mt-5 font-mono text-xs font-semibold text-teal-700">
                  {project.category}
                </p>
                <h3 className="mt-1.5 font-[var(--font-display)] text-lg font-bold text-[#0f292e] sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3b5960]">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {project.features.slice(0, 4).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-xs font-medium text-[#1e434a]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-teal-700/15 bg-white/85 px-2.5 py-1 font-mono text-[11px] font-medium text-[#1e434a]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <ProjectActions
                project={project}
                onOpenDetails={setSelectedProject}
              />
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f292e]/50 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-teal-700/20 bg-[#f4fbf9] p-5 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-semibold text-teal-700">
                    {selectedProject.category}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-[var(--font-display)] text-xl font-bold text-[#0f292e] sm:text-2xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="rounded-lg border border-teal-700/20 bg-white p-2 text-[#3b5960] transition-colors hover:text-[#0f292e]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selectedProject.image && (
                <div className="mt-4 overflow-hidden rounded-xl border border-teal-700/20 bg-[#0f292e]">
                  <img
                    src={selectedProject.image}
                    alt={`${selectedProject.title} preview`}
                    className={`aspect-[16/10] w-full ${
                      selectedProject.imageFit === 'contain'
                        ? 'object-contain p-1.5'
                        : 'object-cover object-top'
                    }`}
                  />
                </div>
              )}

              <p className="mt-4 text-sm leading-relaxed text-[#2c4a52] sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-teal-700">
                  Key Features
                </h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-[#1e434a]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-teal-700">
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-teal-700/15 bg-white px-3 py-1 font-mono text-xs font-medium text-[#1e434a]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-teal-700/15 pt-5">
                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:brightness-110"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open Live Demo</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 px-4 py-2.5 text-xs font-semibold text-orange-700">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Demo Coming Soon</span>
                  </span>
                )}

                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-teal-700/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#0f292e] transition-all hover:border-teal-600/45"
                  >
                    <Github className="h-3.5 w-3.5 text-teal-700" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
