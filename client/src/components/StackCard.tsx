// client/src/components/StackCard.tsx
import { skillsData } from '../data';

export const StackCard = () => {
  const allSkills = skillsData.flatMap((group) => group.skills);

  return (
    <article className="sm:col-span-2 bento:col-span-2 rounded-card bg-lime text-bg p-7 sm:p-8 flex flex-col gap-3">
      <h2 className="font-display text-lg font-bold tracking-tight text-bg">
        Stack
      </h2>

      <p className="text-sm sm:text-[15px] font-semibold text-bg leading-relaxed">
        {allSkills.join(' · ')}
      </p>
    </article>
  );
};
