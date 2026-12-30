import { LanguageBar } from '../../../entities/language';
import { Reveal } from '../../../shared/ui';
import { useTranslation } from '../../../shared/lib';

export function Stack() {
  const t = useTranslation();
  const stackItems = t.stack.items as { name: string; detail: string; cat: 'core' | 'arch' }[];
  const visible = stackItems;

  const detailColor = (item: { name: string; cat: 'core' | 'arch' }) => {
    if (item.cat === 'core') {
      if (item.name === 'React 18+') return 'text-cyan-600 dark:text-cyan-400';
      if (item.name === 'TypeScript') return 'text-cyan-600 dark:text-cyan-400';
      return 'text-indigo-500 dark:text-indigo-400';
    }
    if (item.name === 'Feature-Sliced Design (FSD)') return 'text-emerald-500';
    if (item.name === 'Web Performance') return 'text-emerald-500';
    return 'text-indigo-500 dark:text-indigo-400';
  };

  const langs = t.stack.languages.items as { name: string; level: string; percent: number; gradient: string; color: string }[];

  return (
    <Reveal>
      <section id="stack" className="pt-12">
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 glass-card rounded-2xl p-6 sm:p-8 cursor-pointer">
            <div className="flex items-center mb-6">
                <h2 className="text-2xl font-bold">{t.stack.title}</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {visible.map((item) => (
                <div
                  key={item.name}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between"
                >
                  <span className="font-semibold text-sm">{item.name}</span>
                  <span className={`text-xs font-mono ${detailColor(item)}`}>{item.detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between cursor-pointer">
            <div>
              <h2 className="text-2xl font-bold mt-1 mb-6">{t.stack.languages.title}</h2>
              <div className="space-y-4">
                {langs.map((l) => (
                  <LanguageBar key={l.name} language={l} />
                ))}
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800">
              {t.stack.languages.note}
            </p>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
