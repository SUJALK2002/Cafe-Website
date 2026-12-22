import { motion } from 'framer-motion';

export default function SectionHeading({
  label,
  lines = [],
  subtitle,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const isDark = theme === 'dark';
  const alignClass =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignClass} ${className}`}>
      {label && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`mb-4 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}
        >
          <span
            className={`inline-block h-px w-8 ${
              isDark ? 'bg-[#C58B36]' : 'bg-[#A65332]'
            }`}
          />
          <span
            className={`text-[11px] font-semibold uppercase tracking-[0.28em] ${
              isDark ? 'text-[#E9D8C3]' : 'text-[#A65332]'
            }`}
          >
            {label}
          </span>
        </motion.div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        className={`font-serif-editorial text-[clamp(2.2rem,8.5vw,4.25rem)] font-medium uppercase leading-[0.98] tracking-[0.02em] ${
          isDark ? 'text-[#F8F3EA]' : 'text-[#2B1B16]'
        }`}
      >
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className={`mt-6 max-w-xl text-sm leading-relaxed sm:text-[15px] md:text-base ${
            isDark ? 'text-[#E9D8C3]/85' : 'text-[#2B1B16]/75'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
