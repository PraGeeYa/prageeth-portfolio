import { FiCheckCircle } from 'react-icons/fi';
import { profile } from '../data/portfolio';
import { Reveal, SectionHeading } from './ui';

const highlights = [
  'Full-stack web apps with React, Spring Boot & Node.js',
  'Clean, responsive UI designed in Figma',
  'REST APIs backed by MySQL, MongoDB & PostgreSQL',
  'Linux server setup with Debian & VMware',
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 xl:gap-28">
        <Reveal className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="absolute -inset-3 -z-10 rotate-3 rounded-[2rem] bg-gradient-to-br from-brand-500/30 to-sky-400/30 blur-sm" />
          <img
            src={profile.photoAlt}
            alt={`${profile.name} at SLIIT`}
            loading="lazy"
            width="948"
            height="960"
            className="aspect-square w-full rounded-[2rem] object-cover object-[50%_35%] shadow-2xl"
          />
        </Reveal>

        <div>
          <SectionHeading eyebrow="About me" title={<>Building software that <span className="text-gradient">feels effortless</span></>} />
          <Reveal delay={0.1}>
            <p className="-mt-6 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">{profile.summary}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm font-medium">
                  <FiCheckCircle className="mt-0.5 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">Let's work together</a>
            <a href={profile.cv} target="_blank" rel="noreferrer" className="btn-ghost">View résumé</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
