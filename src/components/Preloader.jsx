import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';

const ASSETS = [profile.photo, profile.photoAlt];
const MIN_TIME = 2200; // ms the counter takes to reach 100%

function preload(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = resolve;
    img.src = src;
  });
}

export default function Preloader({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduce ? 400 : MIN_TIME;
    let loaded = false;
    let raf;
    let finished = false;
    Promise.all([...ASSETS.map(preload), document.fonts?.ready]).then(() => (loaded = true));
    // never wait forever on slow networks
    const giveUp = setTimeout(() => (loaded = true), 6000);

    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      // hold at 90% until assets are ready
      const cap = loaded ? 100 : 90;
      const value = Math.min(cap, Math.round(eased * 100));
      setProgress(value);
      if (value >= 100 && !finished) {
        finished = true;
        setTimeout(onDone, reduce ? 0 : 350);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    document.body.style.overflow = 'hidden';
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(giveUp);
      document.body.style.overflow = '';
    };
  }, [onDone]);

  const letters = profile.name.split('');

  return (
    <motion.div
      role="progressbar"
      aria-label="Loading portfolio"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-ink-950 p-6 text-white sm:p-10 lg:p-14"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* animated glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-blob absolute left-[10%] top-[15%] h-[40vmax] w-[40vmax] rounded-full bg-brand-600/30 blur-[120px]" />
        <div className="animate-blob animation-delay-2 absolute bottom-[5%] right-[5%] h-[35vmax] w-[35vmax] rounded-full bg-sky-500/20 blur-[120px]" />
        <div className="bg-grid absolute inset-0 opacity-40" />
      </div>

      <div className="relative flex items-center justify-between text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
        <span className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-sky-500 text-sm font-extrabold tracking-normal text-white">
            PW
          </span>
          Portfolio
        </span>
        <span className="hidden sm:inline">{new Date().getFullYear()}</span>
      </div>

      <div className="relative">
        <p className="mb-3 text-sm font-medium text-slate-400 sm:text-base">
          {progress < 40 ? 'Booting up…' : progress < 80 ? 'Loading projects…' : progress < 100 ? 'Almost there…' : 'Welcome!'}
        </p>
        <h1 className="font-display text-[clamp(2.25rem,8vw,7.5rem)] font-bold leading-[0.95] tracking-tight" aria-label={profile.name}>
          {letters.map((ch, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="inline-block"
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15 + i * 0.035, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-3 text-base text-brand-300 sm:text-lg"
        >
          {profile.role}
        </motion.p>
      </div>

      <div className="relative">
        <div className="mb-4 flex items-end justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Loading</span>
          <span className="font-display text-[clamp(3rem,10vw,9rem)] font-bold leading-none tabular-nums">
            {progress}
            <span className="text-brand-400">%</span>
          </span>
        </div>
        <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-500 via-sky-400 to-indigo-400 shadow-[0_0_20px_rgba(96,139,250,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
