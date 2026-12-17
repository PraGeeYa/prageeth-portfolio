import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiDownload, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { navLinks, profile } from '../data/portfolio';
import { useActiveSection, useScrolled, useTheme } from './hooks';

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, toggleTheme] = useTheme();
  const active = useActiveSection(ids);
  const scrolled = useScrolled();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-ink-950/80'
          : 'border-b border-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between lg:h-20" aria-label="Main">
        <a href="#top" className="group flex items-center gap-2.5 font-display text-lg font-bold" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-sky-500 text-sm font-extrabold text-white shadow-md shadow-brand-600/30 transition-transform group-hover:rotate-6">
            PW
          </span>
          <span className="hidden sm:inline">
            {profile.firstName}
            <span className="text-brand-600 dark:text-brand-400">.</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white/70 p-1 text-sm font-medium shadow-sm backdrop-blur md:flex dark:border-white/10 dark:bg-white/5">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className={`relative block rounded-full px-4 py-2 transition-colors ${
                  active === l.id
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-brand-600"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} className="icon-btn" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
            {dark ? <FiSun /> : <FiMoon />}
          </button>
          <a href={profile.cv} download className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            <FiDownload /> Resume
          </a>
          <button
            className="icon-btn md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100dvh' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden md:hidden"
          >
            <ul className="container-x flex flex-col gap-1 pt-4">
              {navLinks.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-xl px-4 py-3.5 font-display text-2xl font-semibold ${
                      active === l.id ? 'bg-brand-600/10 text-brand-600 dark:text-brand-400' : ''
                    }`}
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <li className="mt-4 px-4">
                <a href={profile.cv} download className="btn-primary w-full">
                  <FiDownload /> Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
