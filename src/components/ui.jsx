import { motion, useReducedMotion } from 'framer-motion';
import {
  LuAward, LuBookOpen, LuBriefcase, LuBuilding2, LuCloud, LuCode, LuCpu, LuDatabase, LuGamepad2, LuGlobe,
  LuGraduationCap, LuHousePlug, LuLayoutDashboard, LuMapPin, LuServer, LuSmartphone, LuTarget,
  LuThermometerSun, LuWrench,
} from 'react-icons/lu';

const icons = {
  briefcase: LuBriefcase,
  book: LuGraduationCap,
  pin: LuMapPin,
  code: LuCode,
  layout: LuLayoutDashboard,
  server: LuServer,
  database: LuDatabase,
  cpu: LuCpu,
  tool: LuWrench,
  cloud: LuCloud,
  award: LuAward,
  target: LuTarget,
  thermo: LuThermometerSun,
  school: LuBookOpen,
  building: LuBuilding2,
  home: LuHousePlug,
  web: LuGlobe,
  mobile: LuSmartphone,
  game: LuGamepad2,
};

export function Icon({ name, ...props }) {
  const C = icons[name] ?? LuCode;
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
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </M>
  );
}

export function SectionHeading({ eyebrow, title, children, center = false }) {
  return (
    <Reveal className={`mb-12 max-w-3xl lg:mb-16 ${center ? 'mx-auto text-center' : ''}`}>
      <p className={`mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50/80 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300`}>
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
        {eyebrow}
      </p>
      <h2 className="font-display text-[clamp(2rem,4.6vw,4.25rem)] font-bold leading-[1.05] tracking-tight">{title}</h2>
      {children && <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">{children}</p>}
    </Reveal>
  );
}
