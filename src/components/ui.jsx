import { motion, useReducedMotion } from 'framer-motion';
import {
  FiBookOpen, FiBriefcase, FiCode, FiCpu, FiDatabase, FiLayout, FiMapPin, FiServer, FiTool,
} from 'react-icons/fi';

const icons = {
  briefcase: FiBriefcase,
  book: FiBookOpen,
  pin: FiMapPin,
  code: FiCode,
  layout: FiLayout,
  server: FiServer,
  database: FiDatabase,
  cpu: FiCpu,
  tool: FiTool,
};

export function Icon({ name, ...props }) {
  const C = icons[name] ?? FiCode;
  return <C aria-hidden="true" {...props} />;
}

export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </M>
  );
}

export function SectionHeading({ eyebrow, title, children }) {
  return (
    <Reveal className="mb-12 max-w-3xl lg:mb-16">
      <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">
        <span className="h-px w-8 bg-current" />
        {eyebrow}
      </p>
      <h2 className="font-display text-[clamp(2rem,4.6vw,4.25rem)] font-bold leading-[1.05] tracking-tight">{title}</h2>
      {children && <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">{children}</p>}
    </Reveal>
  );
}
