import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const isEmailJsConfigured = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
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

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!isEmailJsConfigured) {
      openMailtoFallback();
      setStatus({
        type: 'info',
        message:
          'EmailJS is not configured in environment variables. Opened your default email client with the message pre-filled.',
      });
      return;
    }

    setStatus({ type: 'loading', message: '' });

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            from_name: form.name.trim(),
            from_email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          },
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message via EmailJS.');
      }

      setStatus({
        type: 'success',
        message: 'Message sent successfully. I will get back to you soon!',
      });
      setForm(initialForm);
    } catch {
      setStatus({
        type: 'error',
        message: `Could not send automatically. You can email me directly at ${personalInfo.email}.`,
      });
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Great Together."
          subtitle="I'm open to software development internships, entry-level opportunities and interesting collaborations."
        />

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Contact Info & Resume Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="glass-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-[var(--font-display)] text-xl font-bold text-[#0f292e]">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3b5960]">
                Prefer a quick email or want to review my GitHub repositories and
                resume directly? Reach out through any of the links below.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2 rounded-xl border border-teal-700/15 bg-white/85 p-3.5 shadow-xs transition-colors hover:border-teal-600/40">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex min-w-0 flex-1 items-center gap-3 text-sm font-medium text-[#0f292e]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-orange-500" />
                    <span className="truncate">{personalInfo.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="shrink-0 rounded-lg border border-teal-700/15 bg-[#e8f3f0] p-1.5 text-teal-700 transition-colors hover:bg-teal-600 hover:text-white"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-teal-700/15 bg-white/85 p-3.5 text-sm font-medium text-[#0f292e] shadow-xs transition-colors hover:border-teal-600/40"
                >
                  <Github className="h-4 w-4 shrink-0 text-teal-600" />
                  <span className="truncate">github.com/yashuk23</span>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-teal-700/15 bg-white/85 p-3.5 text-sm font-medium text-[#0f292e] shadow-xs transition-colors hover:border-teal-600/40"
                >
                  <Linkedin className="h-4 w-4 shrink-0 text-teal-600" />
                  <span className="truncate">linkedin.com/in/yashuk23</span>
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-teal-700/15 pt-6">
              <a
                href={personalInfo.resumePath}
                download={personalInfo.resumeFileName}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-teal-700/20 bg-white/90 px-5 py-3 text-sm font-semibold text-[#0f292e] shadow-sm transition-all hover:border-teal-600/45 hover:bg-white"
              >
                <Download className="h-4 w-4 text-orange-500" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-teal-800"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full rounded-xl border border-teal-700/20 bg-white/90 px-4 py-3 text-sm text-[#0f292e] placeholder-[#6c8a91] transition-colors focus:border-teal-600 focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-teal-800"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full rounded-xl border border-teal-700/20 bg-white/90 px-4 py-3 text-sm text-[#0f292e] placeholder-[#6c8a91] transition-colors focus:border-teal-600 focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-teal-800"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Internship opportunity / Project collaboration"
                aria-invalid={Boolean(errors.subject)}
                className="w-full rounded-xl border border-teal-700/20 bg-white/90 px-4 py-3 text-sm text-[#0f292e] placeholder-[#6c8a91] transition-colors focus:border-teal-600 focus:outline-none"
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.subject}</p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-teal-800"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the role, project, or collaboration..."
                aria-invalid={Boolean(errors.message)}
                className="w-full resize-y rounded-xl border border-teal-700/20 bg-white/90 px-4 py-3 text-sm text-[#0f292e] placeholder-[#6c8a91] transition-colors focus:border-teal-600 focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.message}</p>
              )}
            </div>

            {status.type !== 'idle' && status.message && (
              <div
                role="status"
                className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs font-medium sm:text-sm ${
                  status.type === 'success'
                    ? 'border-emerald-500/35 bg-emerald-50 text-emerald-800'
                    : status.type === 'error'
                      ? 'border-rose-500/35 bg-rose-50 text-rose-800'
                      : 'border-amber-500/35 bg-amber-50 text-amber-800'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-600/20 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status.type === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>
                      {isEmailJsConfigured ? 'Send Message' : 'Send via Email Client'}
                    </span>
                  </>
                )}
              </button>

              {!isEmailJsConfigured && (
                <span className="font-mono text-[11px] text-[#3b5960]">
                  Mailto fallback active (EmailJS env vars not set)
                </span>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
