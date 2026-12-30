import { useTranslation } from '../../../shared/lib';

export function Footer() {
  const t = useTranslation();
  return (
    <footer className="border-t border-slate-200/70 dark:border-slate-800/70 pt-6 pb-9">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
        <div className="flex items-center gap-5">
          <a href="https://github.com/VladRevucki" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-500 transition-colors">GitHub</a>
          <a href="https://www.linkedin.com/in/vladislavrevucki" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-500 transition-colors">LinkedIn</a>
          <a href="https://t.me/vlad_revucki" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-500 transition-colors">Telegram</a>
        </div>
      </div>
    </footer>
  );
}
