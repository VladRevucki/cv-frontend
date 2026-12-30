import { ExternalLink } from 'lucide-react';
import type { Project } from '../model/types';
import { useTranslation } from '../../../shared/lib';

export function ProjectCard({ project }: { project: Project }) {
  const t = useTranslation();
  const accentGradient =
    project.accent === 'cyan'
      ? 'from-cyan-500/20 via-indigo-500/15 to-slate-900/40'
      : 'from-indigo-500/20 via-purple-500/15 to-slate-900/40';
  const titleHover = project.accent === 'cyan' ? 'group-hover:text-cyan-500' : 'group-hover:text-indigo-400';
  const liveGradient =
    project.accent === 'cyan'
      ? 'from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500'
      : 'from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500';

  return (
    <article className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group">
      <div>
        <div className={`h-40 bg-gradient-to-br ${accentGradient} p-6 flex flex-col gap-3 border-b border-slate-200/70 dark:border-slate-800 relative overflow-hidden`}>
            <span className="px-2.5 py-1 rounded-md bg-white/80 dark:bg-slate-900/80 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 w-max">
              {project.badge}
            </span>
          <div className='flex flex-col gap-2'>
            <h3 className={`text-2xl font-bold tracking-tight transition-colors ${titleHover}`}>{project.title}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">{project.description}</p>
          </div>
        </div>

        <div className="p-6">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">{project.longDescription}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 flex flex-wrap gap-3">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r ${liveGradient} text-white text-sm font-medium transition-all`}
        >
          <span>{t.portfolio.live}</span>
          <ExternalLink className="w-4 h-4" />
        </a>
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium transition-colors"
        >
          <span>GitHub</span>
        </a>
      </div>
    </article>
  );
}
