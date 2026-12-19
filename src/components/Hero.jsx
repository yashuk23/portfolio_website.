import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
  Terminal,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.04,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const terminalTabs = [
  { id: 'profile', label: 'profile.js' },
  { id: 'stack', label: 'stack.json' },
  { id: 'status', label: 'status.log' },
];

export function Hero() {
  const [activeTab, setActiveTab] = useState('profile');
  const [copied, setCopied] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Subtle Architectural Grid & Energetic Ambient Washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-80 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[380px] w-[520px] -translate-x-1/2 rounded-full bg-teal-400/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-0 h-[360px] w-[420px] rounded-full bg-orange-400/15 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="min-w-0 lg:col-span-7"
          >
            <motion.div
              variants={itemVariants}
              className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-teal-600/20 bg-white/75 px-3.5 py-1.5 text-xs font-medium text-teal-900 shadow-sm backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="truncate">
                Open to Software Development Internships &amp; Entry-Level Roles
              </span>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mb-2 font-mono text-sm font-semibold tracking-wide text-teal-700"
            >
              Hi, I&apos;m {personalInfo.name}
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="font-[var(--font-display)] text-3xl font-bold tracking-tight text-[#0f292e] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              Building Scalable Applications.{' '}
              <span className="bg-gradient-to-r from-teal-600 via-emerald-600 to-orange-500 bg-clip-text text-transparent">
                Solving Real Problems.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-4 font-mono text-xs font-medium leading-relaxed text-[#2c4a52] sm:mt-5 sm:text-sm"
            >
              Computer Engineering Student <span className="text-orange-500">|</span>{' '}
              Software Developer <span className="text-orange-500">|</span> Java{' '}
              <span className="text-orange-500">|</span> MERN Stack{' '}
              <span className="text-orange-500">|</span> DSA
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#3b5960] sm:mt-5 sm:text-base lg:text-lg"
            >
              I&apos;m a Computer Engineering student passionate about software
              development, problem-solving and building practical applications. I enjoy
              turning ideas into scalable and user-friendly software solutions.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-600/25 transition-all hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-[#e8f3f0] sm:w-auto"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={personalInfo.resumePath}
                download={personalInfo.resumeFileName}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-teal-700/20 bg-white/80 px-5 py-3 text-sm font-semibold text-[#0f292e] shadow-sm backdrop-blur-md transition-all hover:border-teal-600/45 hover:bg-white sm:w-auto"
              >
                <Download className="h-4 w-4 text-orange-500" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 px-4 py-3 text-sm font-semibold text-orange-700 transition-colors hover:bg-orange-500/20 sm:w-auto"
              >
                <Send className="h-4 w-4 text-orange-600" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Social & Quick Copy Links */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-wrap items-center gap-3 border-t border-teal-700/15 pt-6"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Yash Kanawade on GitHub"
                className="inline-flex items-center gap-2 rounded-lg border border-teal-700/15 bg-white/75 px-3.5 py-2 text-xs font-medium text-[#0f292e] shadow-sm transition-all hover:border-teal-600/40 hover:bg-white"
              >
                <Github className="h-4 w-4 text-teal-600" />
                <span>github.com/yashuk23</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Yash Kanawade on LinkedIn"
                className="inline-flex items-center gap-2 rounded-lg border border-teal-700/15 bg-white/75 px-3.5 py-2 text-xs font-medium text-[#0f292e] shadow-sm transition-all hover:border-teal-600/40 hover:bg-white"
              >
                <Linkedin className="h-4 w-4 text-teal-600" />
                <span>linkedin.com/in/yashuk23</span>
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email Yash Kanawade"
                className="inline-flex items-center gap-2 rounded-lg border border-teal-700/15 bg-white/75 px-3.5 py-2 text-xs font-medium text-[#0f292e] shadow-sm transition-all hover:border-teal-600/40 hover:bg-white"
              >
                <Mail className="h-4 w-4 text-orange-500" />
                <span className="max-w-[200px] truncate sm:max-w-none">
                  {personalInfo.email}
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-teal-700/15 bg-white/65 px-3 py-2 text-xs font-medium text-[#2c4a52] transition-colors hover:border-teal-600/40 hover:bg-white"
                title="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="font-semibold text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-teal-600" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Developer Workbench Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="glass-card rounded-2xl p-1.5">
              {/* Crisp dark-teal code editor contrast inside fresh studio card */}
              <div className="rounded-xl bg-[#0f292e] p-4 text-slate-100 shadow-inner sm:p-6">
                {/* Window Chrome + Interactive Tabs */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-teal-200/15 pb-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>

                  <div className="flex items-center gap-1 rounded-lg bg-[#091c20] p-1">
                    {terminalTabs.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`rounded-md px-2 py-1 font-mono text-[11px] transition-colors ${
                          activeTab === tab.id
                            ? 'bg-teal-600 text-white'
                            : 'text-teal-200/70 hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interactive Tab Content */}
                {activeTab === 'profile' && (
                  <pre className="overflow-x-auto font-mono text-[11px] leading-6 sm:text-[13px]">
                    <code>
                      <span className="text-teal-300">{'const '}</span>
                      <span className="text-orange-300">developer</span>
                      <span className="text-teal-100/70">{' = {\n'}</span>
                      <span className="text-teal-100/70">{'  name: '}</span>
                      <span className="text-emerald-300">&quot;Yash Kanawade&quot;</span>
                      <span className="text-teal-100/70">{',\n'}</span>
                      <span className="text-teal-100/70">{'  degree: '}</span>
                      <span className="text-emerald-300">&quot;B.E. Computer Engg&quot;</span>
                      <span className="text-teal-100/70">{',\n'}</span>
                      <span className="text-teal-100/70">{'  cgpa: '}</span>
                      <span className="text-amber-300">9.67</span>
                      <span className="text-teal-100/70">{',\n'}</span>
                      <span className="text-teal-100/70">{'  dsaSolved: '}</span>
                      <span className="text-emerald-300">&quot;200+ problems&quot;</span>
                      <span className="text-teal-100/70">{',\n'}</span>
                      <span className="text-teal-100/70">{'  focus: '}</span>
                      <span className="text-emerald-300">&quot;Full-Stack &amp; Java&quot;</span>
                      <span className="text-teal-100/70">{'\n};'}</span>
                    </code>
                  </pre>
                )}

                {activeTab === 'stack' && (
                  <pre className="overflow-x-auto font-mono text-[11px] leading-6 sm:text-[13px]">
                    <code>
                      <span className="text-teal-100/70">{'{\n'}</span>
                      <span className="text-orange-300">{'  "languages"'}</span>
                      <span className="text-teal-100/70">{': ['}</span>
                      <span className="text-emerald-300">&quot;Java&quot;, &quot;C++&quot;, &quot;JS&quot;</span>
                      <span className="text-teal-100/70">{'],\n'}</span>
                      <span className="text-orange-300">{'  "frontend"'}</span>
                      <span className="text-teal-100/70">{': ['}</span>
                      <span className="text-emerald-300">&quot;React&quot;, &quot;Tailwind&quot;</span>
                      <span className="text-teal-100/70">{'],\n'}</span>
                      <span className="text-orange-300">{'  "backend"'}</span>
                      <span className="text-teal-100/70">{': ['}</span>
                      <span className="text-emerald-300">&quot;Node.js&quot;, &quot;Express&quot;</span>
                      <span className="text-teal-100/70">{'],\n'}</span>
                      <span className="text-orange-300">{'  "database"'}</span>
                      <span className="text-teal-100/70">{': ['}</span>
                      <span className="text-emerald-300">&quot;MongoDB&quot;, &quot;MySQL&quot;</span>
                      <span className="text-teal-100/70">{']\n}'}</span>
                    </code>
                  </pre>
                )}

                {activeTab === 'status' && (
                  <div className="space-y-2.5 py-1 font-mono text-xs text-teal-100">
                    <div className="flex items-center gap-2 text-emerald-300">
                      <Terminal className="h-3.5 w-3.5 shrink-0" />
                      <span>Ready for SWE internships &amp; full-time roles</span>
                    </div>
                    <p className="text-teal-200/80">
                      &gt; Zensar Technologies: Trainee (Jan 2026)
                    </p>
                    <p className="text-teal-200/80">
                      &gt; CodeAlpha: Frontend Intern (Jan–Feb 2026)
                    </p>
                    <p className="text-orange-300">
                      &gt; 5-Star Java on HackerRank | 3 Featured Projects
                    </p>
                  </div>
                )}

                {/* Quick Engineering Metrics Strip */}
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-teal-200/15 pt-4 sm:gap-2.5">
                  <div className="rounded-lg border border-teal-200/15 bg-[#091c20] p-2.5">
                    <p className="font-mono text-[10px] text-teal-200/70 sm:text-[11px]">
                      CGPA
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-white sm:text-sm">
                      9.67/10
                    </p>
                  </div>
                  <div className="rounded-lg border border-teal-200/15 bg-[#091c20] p-2.5">
                    <p className="font-mono text-[10px] text-teal-200/70 sm:text-[11px]">
                      DSA
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-white sm:text-sm">
                      200+
                    </p>
                  </div>
                  <div className="rounded-lg border border-teal-200/15 bg-[#091c20] p-2.5">
                    <p className="font-mono text-[10px] text-teal-200/70 sm:text-[11px]">
                      GRAD
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-orange-300 sm:text-sm">
                      2027
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
