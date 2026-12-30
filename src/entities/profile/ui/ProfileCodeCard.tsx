import { useTranslation } from '../../../shared/lib';

export function ProfileCodeCard() {
  const t = useTranslation();
  const profile = { name: 'Владислав Ревуцкий', role: 'Front-End Developer', coreStack: ['React', 'TypeScript', 'Next.js', 'FSD'], domains: ['Real-time Transport', 'Marketplace', 'iGaming', 'Enterprise'] };
  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 shadow-2xl relative overflow-hidden animate-float cursor-pointer">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200/70 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500/80" />
          <span className="w-3 h-3 rounded-full bg-amber-400/80" />
          <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
        </div>
        <span className="text-xs font-mono text-slate-400">{t.codeCard.filename}</span>
      </div>
      <pre className="font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto text-slate-700 dark:text-slate-300"><code>{`export const `}<span className="text-cyan-600 dark:text-cyan-400">profile</span>{` = {\n`}{`  `}<span className="text-slate-500">name:</span>{` `}<span className="text-emerald-600 dark:text-emerald-400">'{profile.name}'</span>{`,\n`}{`  `}<span className="text-slate-500">role:</span>{` `}<span className="text-emerald-600 dark:text-emerald-400">'{profile.role}'</span>{`,\n`}{`  `}<span className="text-slate-500">experience:</span>{` `}<span className="text-amber-600 dark:text-amber-300">'5+ лет (с 2022)'</span>{`,\n`}{`  `}<span className="text-slate-500">coreStack:</span>{` [\n`}{profile.coreStack.map((s, i) => (
        <span key={s}>
          {`    `}<span className="text-emerald-600 dark:text-emerald-400">'{s}'</span>{i < profile.coreStack.length - 1 ? ', ' : ''}{'\n'}
        </span>
      ))}{`  ],\n`}{`  `}<span className="text-slate-500">domains:</span>{` [\n`}{profile.domains.map((d, i) => (
        <span key={d}>
          {`    `}<span className="text-emerald-600 dark:text-emerald-400">'{d}'</span>{i < profile.domains.length - 1 ? ', ' : ''}{'\n'}
        </span>
      ))}{`  ],\n`}{`  `}<span className="text-slate-500">languages:</span>{` {\n`}{`    `}<span className="text-slate-500">be:</span>{` `}<span className="text-emerald-600 dark:text-emerald-400">'Родной'</span>{`,\n`}{`    `}<span className="text-slate-500">ru:</span>{` `}<span className="text-emerald-600 dark:text-emerald-400">'C2'</span>{`,\n`}{`    `}<span className="text-slate-500">en:</span>{` `}<span className="text-emerald-600 dark:text-emerald-400">'B1'</span>{`\n`}{`  `}{`}\n`}{`};`}</code></pre>
    </div>
  );
}
