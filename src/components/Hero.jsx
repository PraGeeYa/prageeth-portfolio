import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform,
} from 'framer-motion';
import { FiArrowDown, FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiFastapi, SiNextdotjs, SiPython, SiReact } from 'react-icons/si';
import { profile, stats, status } from '../data/portfolio';
import { Icon } from './ui';

const ease = [0.16, 1, 0.3, 1];

function RotatingRole() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <span className="relative inline-grid h-[1.4em] overflow-hidden align-bottom leading-[1.4]">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          className="text-gradient whitespace-nowrap"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function SplitWord({ text, delay = 0, className = '' }) {
  return (
    <span className={`inline-block overflow-hidden whitespace-nowrap pb-[0.08em] align-bottom ${className}`} aria-label={text}>
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={{ y: '105%' }}
          animate={{ y: 0 }}
          transition={{ delay: delay + i * 0.04, duration: 0.8, ease }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const num = parseInt(value, 10);
  const suffix = value.replace(String(num), '');
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, num, { duration: 1.6, delay: 0.6, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, num]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

const badges = [
  { icon: SiReact, label: 'React', cls: 'left-[-6%] top-[14%]', color: 'text-sky-500', delay: 0 },
  { icon: SiFastapi, label: 'FastAPI', cls: 'right-[-8%] top-[34%]', color: 'text-teal-500', delay: 1.2 },
  { icon: SiPython, label: 'ML · Python', cls: 'left-[-10%] top-[52%]', color: 'text-amber-500', delay: 2.1 },
  { icon: SiNextdotjs, label: 'Next.js', cls: 'right-[-4%] top-[6%]', color: 'text-slate-900 dark:text-white', delay: 0.6 },
];

function Portrait() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 18 });
  const imgX = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 150, damping: 18 });

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3, ease }}
      className="relative mx-auto w-full max-w-[22rem] [perspective:1200px] sm:max-w-md lg:max-w-[min(100%,calc((100svh-13rem)*0.8))]"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* rotating ring */}
      <div className="animate-spin-slow pointer-events-none absolute -inset-6 rounded-full border border-dashed border-brand-400/40 sm:-inset-10" />
      <div className="pointer-events-none absolute -inset-2 rounded-[2.5rem] bg-gradient-to-br from-brand-500/40 via-sky-400/30 to-indigo-500/40 blur-2xl" />

      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-brand-500 via-brand-600 to-sky-500 shadow-2xl shadow-brand-900/30 ring-1 ring-white/20"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.4),transparent_55%)]" />
        <div className="bg-grid absolute inset-0 opacity-40 [mask-image:none]" />
        <span className="pointer-events-none absolute inset-x-0 top-[6%] select-none text-center font-display text-[clamp(4rem,9vw,8rem)] font-bold leading-none text-white/15">
          {'</>'}
        </span>
        <motion.img
          style={{ x: imgX }}
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width="423"
          height="590"
          fetchPriority="high"
          className="absolute bottom-0 left-1/2 h-[93%] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-2xl"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-brand-900/40 to-transparent" />
      </motion.div>

      {/* floating tech badges */}
      {badges.map(({ icon: I, label, cls, color, delay }, i) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 + i * 0.12, duration: 0.5, ease }}
          className={`absolute z-10 hidden sm:block ${cls}`}
        >
          <div className="animate-float card flex items-center gap-2 px-3 py-2 text-sm font-semibold text-slate-800 shadow-xl dark:bg-ink-800/90 dark:text-slate-100" style={{ animationDelay: `${delay}s` }}>
            <I className={`text-lg ${color}`} aria-hidden="true" /> {label}
          </div>
        </motion.div>
      ))}

      {/* status card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6, ease }}
        className="card absolute -bottom-8 left-1/2 z-10 w-[min(17rem,92%)] -translate-x-1/2 p-4 shadow-2xl sm:-left-10 sm:translate-x-0 dark:bg-ink-800/95"
      >
        <ul className="space-y-3 text-sm">
          {status.map((s) => (
            <li key={s.label} className="flex items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
                <Icon name={s.icon} />
              </span>
              <span className="leading-tight">
                <span className="block text-[11px] text-slate-500 dark:text-slate-400">{s.label}</span>
                <span className="font-semibold">{s.value}</span>
              </span>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}

const fade = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export default function Hero() {
  const [first, ...rest] = profile.name.split(' ');
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center pt-28 pb-24 lg:pt-24">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" />

      <div className="container-x grid items-center gap-x-16 gap-y-20 lg:grid-cols-[1.2fr_0.8fr] xl:gap-x-24">
        <div>
          {profile.available && (
            <motion.div {...fade(0)} className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-700 backdrop-blur sm:text-sm dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for freelance & new opportunities
            </motion.div>
          )}

          <motion.p {...fade(0.05)} className="text-lg font-medium text-slate-600 sm:text-xl dark:text-slate-400">
            Hi there 👋, I'm
          </motion.p>
          <h1 className="mt-2 font-display text-[clamp(2.75rem,min(6.4vw,11svh),7.5rem)] font-bold leading-[0.95] tracking-tight">
            <SplitWord text={first} delay={0.1} />
            <br />
            <SplitWord text={rest.join(' ')} delay={0.35} className="text-slate-400 dark:text-slate-500" />
          </h1>
          <motion.p {...fade(0.6)} className="mt-5 font-display text-[clamp(1.25rem,2.1vw,2.1rem)] font-semibold">
            <RotatingRole />
          </motion.p>
          <motion.ul {...fade(0.65)} className="mt-4 flex flex-wrap gap-2" aria-label="Headline">
            {profile.headline.map((h) => (
              <li key={h} className="rounded-full border border-slate-200 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-slate-700 backdrop-blur sm:text-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                {h}
              </li>
            ))}
          </motion.ul>
          <motion.p {...fade(0.7)} className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg xl:text-xl dark:text-slate-400">
            {profile.tagline}
          </motion.p>

          <motion.div {...fade(0.8)} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary group sm:!px-7 sm:!py-3.5 sm:!text-base">
              View my work <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href={profile.cv} download className="btn-ghost sm:!px-7 sm:!py-3.5 sm:!text-base">
              <FiDownload /> Download CV
            </a>
            <div className="flex gap-2 sm:ml-2">
              <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn sm:h-12 sm:w-12" aria-label="GitHub"><FiGithub /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn sm:h-12 sm:w-12" aria-label="LinkedIn"><FiLinkedin /></a>
              <a href={`mailto:${profile.email}`} className="icon-btn sm:h-12 sm:w-12" aria-label="Email"><FiMail /></a>
            </div>
          </motion.div>

          <motion.dl {...fade(0.9)} className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-slate-200 pt-7 dark:border-white/10">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-[clamp(1.875rem,3.2vw,3rem)] font-bold leading-none">
                  <CountUp value={s.value} />
                </dd>
                <dd className="mt-2 text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <Portrait />
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 transition-colors hover:text-brand-600 lg:flex"
        aria-label="Scroll to About"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-current pt-2">
          <span className="h-2 w-1 animate-bounce rounded-full bg-current" />
        </span>
        <FiArrowDown className="sr-only" />
      </motion.a>
    </section>
  );
}
