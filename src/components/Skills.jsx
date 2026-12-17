import { skills } from '../data/portfolio';
import { Icon, Reveal, SectionHeading } from './ui';
import { spotlightMove } from './hooks';

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Skills" title={<>Tech stack &amp; <span className="text-gradient">tools</span></>}>
          Frameworks, languages and platforms I use to ship full-stack apps, ML pipelines and cloud deployments.
        </SectionHeading>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.06}>
              <div onMouseMove={spotlightMove} className="card spotlight group h-full p-6 lg:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/5 dark:hover:border-brand-500/40">
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-xl text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-500/15 dark:text-brand-300">
                    <Icon name={group.icon} />
                  </span>
                  <h3 className="font-display text-lg font-semibold">{group.category}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="chip">{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
