import { motion } from 'framer-motion';

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 sm:mb-12 md:mb-14"
    >
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
        <span className="h-0.5 w-6 rounded-full bg-gradient-to-r from-teal-500 to-orange-500" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#0f292e] sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#3b5960] sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
