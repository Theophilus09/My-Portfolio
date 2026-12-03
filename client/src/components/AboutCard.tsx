// client/src/components/AboutCard.tsx
import { educationData } from '../data';

export const AboutCard = () => {
  const edu = educationData[0];

  return (
    <article className="sm:col-span-2 bento:col-span-2 rounded-card bg-card border border-border p-7 sm:p-8 flex flex-col justify-between gap-3">
      <h2 className="font-display text-base font-semibold text-lime">
        From engineer to developer
      </h2>

      <div className="space-y-2.5 text-sm sm:text-[15px] text-muted leading-relaxed">
        {edu && (
          <p>
            {edu.qualification} in {edu.course}, {edu.institution} ({edu.period}).
          </p>
        )}
        <p>
          I focus on reusable components, responsive layouts tested across browsers, and a clear Git workflow with code review.
        </p>
      </div>
    </article>
  );
};

