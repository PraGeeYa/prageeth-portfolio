import { FiAward, FiBookOpen, FiBriefcase, FiExternalLink } from 'react-icons/fi';
import { certifications, journey } from '../data/portfolio';
import { Reveal, SectionHeading } from './ui';

export default function Journey() {
  return (
    <section id="journey" className="py-20 md:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Experience" title={<>Experience &amp; <span className="text-gradient">education</span></>} />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <ol className="relative space-y-6 border-l-2 border-slate-200 pl-8 dark:border-white/10">
            {journey.map((j, i) => {
              const work = j.type === 'Experience';
              const I = work ? FiBriefcase : FiBookOpen;
              return (
                <Reveal as="li" key={j.title + j.org} delay={i * 0.08} className="relative">
                  <span
                    className={`absolute -left-[3.05rem] top-5 grid h-9 w-9 place-items-center rounded-full border-4 border-slate-50 text-white dark:border-ink-950 ${
                      work ? 'bg-brand-600' : 'bg-emerald-500'
                    }`}
                  >
                    <I size={14} aria-hidden="true" />
                  </span>
                  <div className="card p-6 transition-colors hover:border-brand-300 dark:hover:border-brand-500/40">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      {j.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Now
                        </span>
                      )}
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                          work
                            ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300'
                            : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                        }`}
                      >
                        {j.type}
                      </span>
                      {j.period && <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{j.period}</span>}
                    </div>
                    <h3 className="font-display text-xl font-semibold">{j.title}</h3>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">{j.org}</p>
                    {j.desc && <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{j.desc}</p>}
                  </div>
                </Reveal>
              );
            })}
          </ol>

          <div>
            <Reveal>
              <h3 className="mb-5 flex items-center gap-2 font-display text-xl font-semibold">
                <FiAward className="text-brand-600 dark:text-brand-400" aria-hidden="true" /> Certifications
              </h3>
            </Reveal>
            <ul className="space-y-4">
              {certifications.map((c, i) => (
                <Reveal as="li" key={c.name} delay={i * 0.08}>
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noreferrer"
                    className="card group block p-5 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg dark:hover:border-brand-500/40"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-semibold leading-snug">{c.name}</h4>
                      <FiExternalLink className="mt-1 shrink-0 text-slate-400 transition-colors group-hover:text-brand-600" aria-hidden="true" />
                    </div>
                    <p className="mt-1 text-xs font-semibold text-brand-600 dark:text-brand-400">{c.issuer}</p>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{c.desc}</p>
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
