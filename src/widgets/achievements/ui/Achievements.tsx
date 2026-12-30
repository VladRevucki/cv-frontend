import type { Achievement } from '../../../entities/achievement';
import { AchievementCard } from '../../../entities/achievement';
import { Reveal } from '../../../shared/ui';
import { useTranslation } from '../../../shared/lib';

export function Achievements() {
  const t = useTranslation();
  return (
    <Reveal>
      <section id="achievements" className="py-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
            <h2 className="text-2xl sm:text-3xl font-bold mt-1">{t.achievements.title}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{t.achievements.subtitle}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {t.achievements.items.map((a) => (
            <AchievementCard key={a.id} achievement={a as Achievement} />
          ))}
        </div>
      </section>
    </Reveal>
  );
}
