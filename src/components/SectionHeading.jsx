import { motion } from 'framer-motion';

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="mb-10 sm:mb-12 md:mb-14"
    >
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-600/20 bg-white/75 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-700 shadow-2xs">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-teal-500 to-orange-500" />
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
