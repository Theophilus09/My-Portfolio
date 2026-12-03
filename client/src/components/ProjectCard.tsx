// client/src/components/ProjectCard.tsx
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article className="sm:col-span-1 bento:col-span-2 rounded-card bg-card border border-border p-5 sm:p-6 flex flex-col gap-4 transition-colors hover:border-muted/40">
      {/* 16:10 Project Screenshot */}
      <div className="aspect-[16/10] w-full overflow-hidden rounded-media bg-bg border border-border">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} web application screenshot`}
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm text-muted p-4 text-center">
            {project.title} screenshot
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 gap-2.5">
        <h3 className="font-display text-xl font-bold text-ink tracking-tight">
          {project.title}
        </h3>

        {project.problem ? (
          <p className="text-sm text-muted leading-relaxed">{project.problem}</p>
        ) : (
          <p className="text-sm text-muted leading-relaxed">{project.description}</p>
        )}

        {project.whatIBuilt.length > 0 && (
          <ul className="list-disc pl-4 space-y-1 text-sm text-muted leading-relaxed">
            {project.whatIBuilt.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )}

        {project.hardestPart && (
          <p className="text-sm text-muted leading-relaxed">
            <strong className="font-semibold text-ink">Hardest part:</strong>{' '}
            {project.hardestPart}
          </p>
        )}

        <p className="text-xs font-medium text-lime leading-relaxed pt-1">
          {project.tags.join(' · ')}
        </p>

        <div className="mt-auto pt-2 flex items-center gap-5 text-sm font-semibold">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live site`}
              className="text-lime underline underline-offset-4 hover:text-lime-hover transition-colors"
            >
              Live site
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="text-lime underline underline-offset-4 hover:text-lime-hover transition-colors"
            >
              Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
