import type { Project } from '../../../entities/project';
import { ProjectCard } from '../../../entities/project';
import { Reveal } from '../../../shared/ui';
import { useTranslation } from '../../../shared/lib';
import { Github } from 'lucide-react';

export function Portfolio() {
  const t = useTranslation();
  return (
    <Reveal>
      <section id="portfolio" className="py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
            <h2 className="text-2xl sm:text-3xl font-bold mt-1">{t.portfolio.title}</h2>
          <a
            href="https://github.com/VladRevucki"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-cyan-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1.5"
          >
            <span>{t.portfolio.allRepos}</span>
            <Github className="w-4 h-4" />
          </a>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {(t.portfolio.items as Project[]).map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </section>
    </Reveal>
  );
}
