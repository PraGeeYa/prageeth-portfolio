import { skills } from '../data/portfolio';

const items = [...new Set(skills.flatMap((s) => s.items))];

export default function Marquee() {
  const row = (hidden) => (
    <ul className="animate-marquee flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-10 whitespace-nowrap font-display text-xl font-semibold text-slate-400 sm:text-2xl dark:text-slate-500">
          {t}
          <span className="text-brand-500">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="relative flex overflow-hidden border-y border-slate-200/80 bg-white/50 py-6 backdrop-blur-sm [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] dark:border-white/10 dark:bg-white/[0.02]">
      {row(false)}
      {row(true)}
    </div>
  );
}
