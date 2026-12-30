import { useLanguage } from '../../../shared/lib';

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden text-xs font-mono">
      <button
        onClick={() => setLang('ru')}
        className={`px-2.5 py-2 transition-colors ${
          lang === 'ru'
            ? 'bg-cyan-500 text-white'
            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
        aria-label="Русский"
      >
        RU
      </button>
      <button
        onClick={() => setLang('en')}
        className={`px-2.5 py-2 transition-colors ${
          lang === 'en'
            ? 'bg-cyan-500 text-white'
            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
        aria-label="English"
      >
        EN
      </button>
    </div>
  );
}
