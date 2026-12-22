import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  className = '',
  target,
  rel,
  icon: Icon,
  ariaLabel,
}) {
  const baseStyles =
    'group relative inline-flex min-h-[44px] items-center justify-center gap-2.5 px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer select-none whitespace-nowrap sm:px-7 sm:tracking-[0.22em]';

  const variants = {
    primary:
      'bg-[#A65332] text-[#F8F3EA] hover:bg-[#884023] border border-[#A65332] hover:border-[#884023]',
    dark:
      'bg-[#2B1B16] text-[#F8F3EA] hover:bg-[#A65332] border border-[#2B1B16] hover:border-[#A65332]',
    outlineLight:
      'bg-transparent text-[#F8F3EA] border border-[#F8F3EA]/70 hover:bg-[#F8F3EA] hover:text-[#2B1B16]',
    outlineDark:
      'bg-transparent text-[#2B1B16] border border-[#2B1B16]/40 hover:bg-[#2B1B16] hover:text-[#F8F3EA] hover:border-[#2B1B16]',
    ghostLight:
      'bg-transparent text-[#F8F3EA] hover:text-[#E9D8C3] px-0 py-2 border-b border-[#F8F3EA]/40 hover:border-[#C58B36]',
    ghostDark:
      'bg-transparent text-[#2B1B16] hover:text-[#A65332] px-0 py-2 border-b border-[#2B1B16]/30 hover:border-[#A65332]',
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        whileTap={{ scale: 0.98 }}
        className={classes}
      >
        <span>{children}</span>
        {Icon && (
          <Icon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      whileTap={{ scale: 0.98 }}
      className={classes}
    >
      <span>{children}</span>
      {Icon && (
        <Icon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </motion.button>
  );
}
