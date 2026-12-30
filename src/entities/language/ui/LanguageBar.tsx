import type { Language } from '../model/types';

export function LanguageBar({ language }: { language: Language }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1.5">
        <span className="font-medium">{language.name}</span>
        <span className={`font-mono text-xs ${language.color}`}>{language.level}</span>
      </div>
      <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${language.gradient} rounded-full`}
          style={{ width: `${language.percent}%` }}
        />
      </div>
    </div>
  );
}
