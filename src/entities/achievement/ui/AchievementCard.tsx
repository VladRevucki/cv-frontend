import { Zap, Clock, RefreshCw } from 'lucide-react';
import type { Achievement } from '../model/types';

const iconMap = {
  bolt: Zap,
  clock: Clock,
  refresh: RefreshCw,
};

const iconColor: Record<Achievement['color'], string> = {
  cyan: 'bg-cyan-500/15 text-cyan-500',
  indigo: 'bg-indigo-500/15 text-indigo-400',
  emerald: 'bg-emerald-500/15 text-emerald-400',
};

export function AchievementCard({ achievement }: { achievement: Achievement }) {
  const Icon = iconMap[achievement.icon];
  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col justify-between cursor-pointer">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconColor[achievement.color]}`}>
            <Icon className="w-6 h-6" />
          </div>
          <span className={`text-xs font-mono px-2.5 py-1 rounded-full font-semibold ${achievement.badgeColor}`}>
            {achievement.badge}
          </span>
        </div>
        <div className="text-3xl font-extrabold tracking-tight mb-1">{achievement.value}</div>
        <h3 className="font-semibold text-base mb-2">{achievement.title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{achievement.description}</p>
      </div>
    </div>
  );
}
