import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { FiArrowUpRight, FiCheck, FiGithub, FiLock } from 'react-icons/fi';
import { featured } from '../data/portfolio';
import { Icon, Reveal, SectionHeading } from './ui';

const linkLabels = {
  live: 'Live site',
  code: 'Source code',
  frontend: 'Frontend code',
  backend: 'Backend code',
};

function hostOf(url) {
  try {
    return new URL(url).host;
  } catch {
    return '';
  }
}

function Visual({ p }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const [imgOk, setImgOk] = useState(Boolean(p.image));
  const url = p.links.live ? hostOf(p.links.live) : `${p.name.toLowerCase().replace(/[^a-z]+/g, '-')}.project`;

  return (
    <div ref={ref} className={`relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br ${p.accent} p-5 shadow-2xl shadow-brand-900/15 sm:p-8 lg:p-10`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.35),transparent_55%)]" />
      <div className="bg-grid absolute inset-0 opacity-30 [mask-image:none]" />
      <motion.div style={{ y }} className="relative">
        {/* browser mockup */}
        <div className="overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/5 dark:bg-ink-900">
          <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-white/10 dark:bg-ink-800">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-[11px] text-slate-500 dark:bg-white/5 dark:text-slate-400">
              {url}
            </span>
          </div>
          <div className="relative aspect-[16/10] bg-slate-100 dark:bg-ink-950">
            {imgOk ? (
              <img
                src={p.image}
                alt={`${p.name} screenshot`}
                loading="lazy"
                onError={() => setImgOk(false)}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            ) : (
              <div className={`absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br ${p.accent} p-6 text-center text-white`}>
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/20 text-3xl backdrop-blur">
                  <Icon name={p.icon} />
                </span>
                <span className="font-display text-2xl font-bold sm:text-3xl">{p.name}</span>
                <span className="text-sm text-white/80">{p.kind}</span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function FeaturedItem({ p, index }) {
  const flip = index % 2 === 1;
  const entries = Object.entries(p.links);
  return (
    <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-24">
      <Reveal className={flip ? 'lg:order-2' : ''}>
        <Visual p={p} />
      </Reveal>
      <Reveal delay={0.1}>
        <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
          <span className="font-display text-4xl font-bold text-slate-200 dark:text-white/10">{String(index + 1).padStart(2, '0')}</span>
          <span className="rounded-full bg-brand-600/10 px-3 py-1 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">{p.kind}</span>
          <span className="text-slate-500 dark:text-slate-400">{p.year}</span>
        </div>
        <h3 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.75rem)] font-bold leading-tight tracking-tight">{p.name}</h3>
        <p className="mt-4 text-base leading-relaxed text-slate-600 lg:text-lg dark:text-slate-400">{p.desc}</p>
        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {p.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2.5 text-sm font-medium">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <FiCheck size={12} aria-hidden="true" />
              </span>
              {h}
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          {entries.length === 0 && (
            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-500 dark:border-white/15 dark:text-slate-400">
              <FiLock aria-hidden="true" /> Private project — details on request
            </span>
          )}
          {entries.map(([k, href], i) => (
            <a
              key={k}
              href={href}
              target="_blank"
              rel="noreferrer"
              className={i === 0 && k === 'live' ? 'btn-primary group' : 'btn-ghost group'}
            >
              {k === 'live' ? null : <FiGithub aria-hidden="true" />}
              {linkLabels[k]}
              {k === 'live' && <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />}
            </a>
          ))}
        </div>
      </Reveal>
    </article>
  );
}

export default function Featured() {
  return (
    <section id="work" className="py-20 md:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Featured projects" title={<>Selected work I'm <span className="text-gradient whitespace-nowrap">proud of</span></>}>
          From a final-year ML research platform to live websites used by real people — here's what I've been building lately.
        </SectionHeading>
        <div className="space-y-24 lg:space-y-36">
          {featured.map((p, i) => (
            <FeaturedItem key={p.name} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
