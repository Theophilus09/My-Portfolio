// client/src/components/ExperienceCard.tsx
import type { Experience } from '../types';

interface ExperienceCardProps {
  experience: Experience;
  spanClass: string;
}

export const ExperienceCard = ({ experience, spanClass }: ExperienceCardProps) => {
  return (
    <article
      className={`${spanClass} rounded-card bg-card border border-border p-6 flex flex-col gap-2.5`}
    >
      <p className="text-xs font-medium text-lime">{experience.period}</p>

      <div>
        <h3 className="font-display text-base font-bold text-ink leading-snug">
          {experience.role}, {experience.company}
        </h3>
        <p className="text-xs text-muted mt-0.5">{experience.location}</p>
      </div>

      <ul className="space-y-1.5 text-sm text-muted leading-relaxed pt-1">
        {experience.highlights.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </article>
  );
};

