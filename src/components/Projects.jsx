import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { profile, projects } from '../data/portfolio';
import { spotlightMove } from './hooks';
import { Icon, Reveal } from './ui';

const iconFor = { Web: 'web', Mobile: 'mobile', Game: 'game' };
const tint = {
  Web: 'from-brand-500 to-sky-500',
  Mobile: 'from-emerald-500 to-teal-500',
  Game: 'from-fuchsia-500 to-violet-600',
};

function ProjectCard({ p }) {
  const main = p.links.live || p.links.code;
  return (
    <div
      onMouseMove={spotlightMove}
      className="card spotlight group relative flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-2xl hover:shadow-brand-900/10 dark:hover:border-brand-500/40"
    >
      <div className="mb-5 flex items-start justify-between">
        <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${tint[p.category]} text-xl text-white shadow-lg transition-transform group-hover:-rotate-6 group-hover:scale-110`}>
          <Icon name={iconFor[p.category]} />
        </span>
        <div className="flex gap-1.5">
          {p.links.code && (
            <a href={p.links.code} target="_blank" rel="noreferrer" className="icon-btn relative z-10 !h-9 !w-9" aria-label={`${p.name} source code`}>
              <FiGithub />
            </a>
          )}
          {p.links.live && (
            <a href={p.links.live} target="_blank" rel="noreferrer" className="icon-btn relative z-10 !h-9 !w-9" aria-label={`${p.name} live site`}>
              <FiArrowUpRight />
            </a>
          )}
        </div>
      </div>
      <h3 className="font-display text-lg font-semibold">
        <a href={main} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:content-['']">
          {p.name}
        </a>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.desc}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5">
        {p.tech.map((t) => (
          <li key={t} className="chip !px-2.5 !py-0.5 !text-[11px]">{t}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Projects() {
  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], []);
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="pb-20 md:pb-32">
      <div className="container-x">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <h3 className="font-display text-[clamp(1.75rem,3vw,2.75rem)] font-bold tracking-tight">More projects</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-400">University, personal and practice projects — all on GitHub.</p>
          </Reveal>
          <Reveal className="flex flex-wrap items-center gap-2">
            <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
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
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost !py-2">
              <FiGithub /> GitHub
            </a>
          </Reveal>
        </div>

        <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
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
