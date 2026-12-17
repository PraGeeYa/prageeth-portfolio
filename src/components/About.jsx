import { about, focus, profile } from '../data/portfolio';
import { spotlightMove } from './hooks';
import { Icon, Reveal, SectionHeading } from './ui';

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Who am I?" title={<>Developer, researcher &amp; <span className="text-gradient">lifelong learner</span></>}>
          {profile.tagline}
        </SectionHeading>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* photo card */}
          <Reveal className="lg:col-span-4 lg:row-span-2">
            <div className="card group relative h-full min-h-[22rem] overflow-hidden p-0">
              <img
                src={profile.photoAlt}
                alt={`${profile.name} at SLIIT`}
                loading="lazy"
                width="948"
                height="960"
                className="absolute inset-0 h-full w-full object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="font-display text-2xl font-bold">{profile.name}</p>
                <p className="mt-1 text-sm text-slate-300">{profile.role} · {profile.location}</p>
              </div>
            </div>
          </Reveal>

          {/* who am I cards */}
          {about.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.07} className="lg:col-span-4">
              <div
                onMouseMove={spotlightMove}
                className="card spotlight group h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/5 lg:p-7 dark:hover:border-brand-500/40"
              >
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-sky-500 text-xl text-white shadow-lg shadow-brand-600/25 transition-transform group-hover:-rotate-6 group-hover:scale-110">
                  <Icon name={a.icon} />
                </span>
                <h3 className="font-display text-lg font-semibold lg:text-xl">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 lg:text-base dark:text-slate-400">{a.text}</p>
              </div>
            </Reveal>
          ))}

          {/* focus + email */}
          <Reveal delay={0.2} className="lg:col-span-12">
            <div className="card flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between lg:p-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Currently focused on</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {focus.map((f) => (
                    <li key={f} className="rounded-full bg-brand-600/10 px-4 py-1.5 text-sm font-semibold text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="#contact" className="btn-primary">Let's work together</a>
                <a href={`mailto:${profile.email}`} className="btn-ghost">{profile.email}</a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
