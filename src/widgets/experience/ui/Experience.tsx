import type { Job } from '../../../entities/job';
import { JobCard } from '../../../entities/job';
import { Reveal } from '../../../shared/ui';
import { useTranslation } from '../../../shared/lib';

export function Experience() {
  const t = useTranslation();
  return (
    <Reveal>
      <section id="experience" className="py-4">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold mt-1">{t.experience.title}</h2>
        </div>
        <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 dark:border-slate-800 space-y-6">
          {t.experience.items.map((job) => (
            <JobCard key={job.id} job={job as Job} />
          ))}
        </div>
      </section>
    </Reveal>
  );
}
