import { useState } from 'react';
import { FiArrowUpRight, FiCheck, FiCopy, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { profile } from '../data/portfolio';
import { Reveal } from './ui';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const items = [
    { icon: FiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: FaWhatsapp, label: 'WhatsApp', value: profile.phone, href: profile.whatsapp, external: true },
    { icon: FiLinkedin, label: 'LinkedIn', value: 'Prageeth Weerasekara', href: profile.linkedin, external: true },
    { icon: FiGithub, label: 'GitHub', value: '@PraGeeYa', href: profile.github, external: true },
  ];

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.08)_1px,transparent_0)] [background-size:28px_28px] px-6 py-14 text-white sm:px-12 md:py-20 xl:px-20 xl:py-28">
            <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-600/40 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-sky-500/30 blur-[100px]" />

            <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Open to new projects
                </p>
                <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-tight">
                  Have a project in mind? <span className="text-brand-300">Let's talk.</span>
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300">
                  Whether it's a web app, an internship or a collaboration, I'd love to hear about it. I usually reply within a day.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={`mailto:${profile.email}`} className="btn bg-white text-slate-900 hover:bg-brand-50">
                    <FiMail /> Send an email
                  </a>
                  <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="btn bg-[#25D366] text-white shadow-lg shadow-[#25D366]/25 hover:bg-[#1ebe5b]">
                    <FaWhatsapp className="text-lg" /> Chat on WhatsApp
                  </a>
                  <button onClick={copy} className="btn border border-white/20 text-white hover:bg-white/10" aria-live="polite">
                    {copied ? <><FiCheck /> Copied!</> : <><FiCopy /> Copy email</>}
                  </button>
                </div>
                <p className="mt-6 flex items-center gap-2 text-sm text-slate-400">
                  <FiMapPin aria-hidden="true" /> {profile.location}
                </p>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {items.map(({ icon: I, label, value, href, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                      className="group flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-brand-400/60 hover:bg-white/10"
                    >
                      <span className="flex items-center justify-between">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500/20 text-brand-200">
                          <I aria-hidden="true" />
                        </span>
                        <FiArrowUpRight className="text-slate-500 transition-colors group-hover:text-white" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-xs text-slate-400">{label}</span>
                        <span className="block break-words text-sm [overflow-wrap:anywhere] font-semibold">{value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
