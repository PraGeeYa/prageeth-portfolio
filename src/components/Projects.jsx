import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub, FiGlobe, FiSmartphone, FiStar } from 'react-icons/fi';
import { IoGameControllerOutline } from 'react-icons/io5';
import { profile, projects } from '../data/portfolio';
import { Reveal, SectionHeading } from './ui';
import { spotlightMove } from './hooks';

const covers = {
  Web: { icon: FiGlobe, bg: 'from-brand-500 to-sky-500' },
  Mobile: { icon: FiSmartphone, bg: 'from-emerald-500 to-teal-500' },
  Game: { icon: IoGameControllerOutline, bg: 'from-fuchsia-500 to-violet-600' },
};

function initials(name) {
  return name
    .replace(/[^A-Za-z ]/g, ' ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function ProjectCard({ p }) {
  const cover = covers[p.category] ?? covers.Web;
  const CoverIcon = cover.icon;
  return (
    <a
      href={p.link}
      target="_blank"
      rel="noreferrer"
      onMouseMove={spotlightMove}
      className="card spotlight group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-2xl hover:shadow-brand-900/10 dark:hover:border-brand-500/40"
    >
      <div className={`relative h-44 overflow-hidden 2xl:h-52 bg-gradient-to-br ${cover.bg}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.35),transparent_50%)]" />
        <span className="absolute -bottom-4 right-3 select-none font-display text-[6rem] font-bold leading-none text-white/20 transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105">
          {initials(p.name)}
        </span>
        <span className="absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-xl bg-white/20 text-xl text-white backdrop-blur">
          <CoverIcon aria-hidden="true" />
        </span>
        {p.featured && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-slate-800">
            <FiStar className="text-amber-500" aria-hidden="true" /> Featured
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold">{p.name}</h3>
          <FiArrowUpRight className="mt-1 shrink-0 text-xl text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-600 dark:group-hover:text-brand-400" aria-hidden="true" />
        </div>
        <p className="flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.desc}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <li key={t} className="chip !px-2.5 !py-0.5 !text-[11px]">{t}</li>
          ))}
        </ul>
      </div>
    </a>
  );
}

export default function Projects() {
  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], []);
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="py-20 md:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Selected work" title="Projects I've built">
            A mix of full-stack web apps, mobile and game projects — click any card to explore the code on GitHub.
          </SectionHeading>
          <Reveal className="mb-12 shrink-0">
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">
              <FiGithub /> All repositories
            </a>
          </Reveal>
        </div>

        <div role="tablist" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
          {categories.map((c) => {
            const count = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length;
            const on = filter === c;
            return (
              <button
                key={c}
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(c)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  on
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                }`}
              >
                {c} <span className="ml-1 opacity-60">{count}</span>
              </button>
            );
          })}
        </div>

        <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-8">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.li
                key={p.name}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard p={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
