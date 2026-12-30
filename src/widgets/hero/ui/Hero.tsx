import { ArrowDown, Github, Linkedin, Mail, Send } from 'lucide-react';
import { ProfileCodeCard } from '../../../entities/profile';
import { useCopy } from '../../../features/copy';
import { useTranslation } from '../../../shared/lib';

export function Hero() {
  const { copy } = useCopy();
  const t = useTranslation();
  return (
    <section id="top" className="py-10 sm:pt-15">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-600 dark:text-cyan-400 text-sm font-mono font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
            {t.hero.name}
            <span className="block mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold gradient-text">
              {t.hero.role}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {t.hero.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 transition-all hover:-translate-y-0.5"
            >
              <span>{t.hero.ctaProjects}</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <button
              onClick={() => copy('vlad-revuckii@mail.ru', t.contacts.copied)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-card font-medium text-sm cursor-pointer hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4 text-cyan-500" />
              <span>{t.hero.emailLabel}</span>
            </button>

            <a
              href="https://github.com/VladRevucki"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-3 rounded-xl glass-card hover:-translate-y-0.5 text-slate-700 dark:text-slate-200"
            >
              <Github className="w-5 h-5" />
            </a>

            <a
              href="https://www.linkedin.com/in/vladislavrevucki"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-3 rounded-xl glass-card hover:-translate-y-0.5 text-slate-700 dark:text-slate-200"
            >
              <Linkedin className="w-5 h-5" />
            </a>

            <a
              href="https://t.me/vlad_revucki"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="p-3 rounded-xl glass-card hover:-translate-y-0.5 text-slate-700 dark:text-slate-200"
            >
              <Send className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ProfileCodeCard />
        </div>
      </div>
    </section>
  );
}
