import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { navLinks, profile } from '../data/portfolio';
import Logo from './Logo';
import { FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 dark:border-white/10">
      <div className="container-x flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <a href="#top" aria-label="Back to top" className="inline-block">
            <Logo nameClass="!text-lg" />
          </a>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} · Designed & built with React and Tailwind CSS
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600 dark:text-slate-400">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="hover:text-brand-600 dark:hover:text-brand-400">{l.label}</a>
          ))}
        </nav>
        <div className="flex gap-2">
          <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub"><FiGithub /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email"><FiMail /></a>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="icon-btn hover:!border-[#25D366] hover:!text-[#25D366]" aria-label="WhatsApp"><FaWhatsapp /></a>
          <a href="#top" className="icon-btn" aria-label="Back to top"><FiArrowUp /></a>
        </div>
      </div>
    </footer>
  );
}
