import type { Job } from '../model/types';

const dotColor: Record<Job['color'], string> = {
  cyan: 'bg-cyan-500',
  indigo: 'bg-indigo-500',
  slate: 'bg-slate-400 dark:bg-slate-600',
};

const roleColor: Record<Job['color'], string> = {
  cyan: 'text-cyan-600 dark:text-cyan-400',
  indigo: 'text-indigo-500 dark:text-indigo-400',
  slate: 'text-slate-600 dark:text-slate-300',
};

const periodColor: Record<Job['color'], string> = {
  cyan: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  indigo: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300',
  slate: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300',
};

export function JobCard({ job }: { job: Job }) {
  return (
    <div className="relative glass-card rounded-2xl p-6 cursor-pointer">
      <span
        className={`absolute -left-[33px] sm:-left-[41px] top-7 w-4 h-4 rounded-full ${dotColor[job.color]} ring-4 ring-white dark:ring-[#070b14]`}
      />
      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
        <div>
          <h3 className="text-lg sm:text-xl font-bold">{job.company}</h3>
          <p className={`text-sm font-medium ${roleColor[job.color]}`}>{job.role}</p>
        </div>
        <span className={`text-xs font-mono px-3 py-1 rounded-full border ${periodColor[job.color]}`}>
          {job.period}
        </span>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">{job.description}</p>
      <div className="flex flex-wrap gap-2">
        {job.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
