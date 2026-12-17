import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiArrowDown, FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { profile, stats, status } from '../data/portfolio';
import { Icon } from './ui';

function RotatingRole() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <span className="relative inline-grid h-[1.3em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-gradient whitespace-nowrap"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const fade = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      {/* background */}
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[120px] dark:bg-brand-600/25" />

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          {profile.available && (
            <motion.div {...fade(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for freelance & new opportunities
            </motion.div>
          )}

          <motion.p {...fade(0.05)} className="text-lg font-medium text-slate-600 dark:text-slate-400">
            Hi, I'm
          </motion.p>
          <motion.h1 {...fade(0.1)} className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {profile.name.split(' ')[0]}
            <br />
            <span className="text-slate-400 dark:text-slate-500">{profile.name.split(' ').slice(1).join(' ')}</span>
          </motion.h1>
          <motion.p {...fade(0.2)} className="mt-5 font-display text-xl font-semibold sm:text-2xl md:text-3xl">
            <RotatingRole />
          </motion.p>
          <motion.p {...fade(0.3)} className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            {profile.tagline}
          </motion.p>

          <motion.div {...fade(0.4)} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary group">
              View my work <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href={profile.cv} download className="btn-ghost">
              <FiDownload /> Download CV
            </a>
            <div className="ml-1 flex gap-2">
              <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                <FiGithub />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                <FiLinkedin />
              </a>
              <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
                <FiMail />
              </a>
            </div>
          </motion.div>

          <motion.dl {...fade(0.5)} className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-white/10">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-bold">{s.value}</dd>
                <dd className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 via-brand-600 to-sky-500 shadow-2xl shadow-brand-900/30">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
            <div className="absolute -bottom-10 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-white/20 blur-3xl" />
            <span className="pointer-events-none absolute inset-x-0 top-6 select-none text-center font-display text-[5.5rem] font-bold leading-none text-white/15 sm:text-[7rem]">
              {'</>'}
            </span>
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width="423"
              height="590"
              fetchPriority="high"
              className="absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-2xl"
            />
          </div>

          {/* floating status card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="card absolute -bottom-6 -left-3 w-[16.5rem] p-4 shadow-xl sm:-left-8 dark:bg-ink-800/90"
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

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="card absolute -right-2 top-8 flex items-center gap-2 px-3.5 py-2.5 text-sm font-semibold shadow-xl sm:-right-6 dark:bg-ink-800/90"
          >
            <span className="text-lg">⚛️</span> React · Spring Boot
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium text-slate-400 transition-colors hover:text-brand-600 lg:flex"
        aria-label="Scroll to About"
      >
        Scroll
        <FiArrowDown className="animate-bounce" />
      </a>
    </section>
  );
}
