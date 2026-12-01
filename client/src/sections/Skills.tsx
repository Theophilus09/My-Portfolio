// client/src/sections/Skills.tsx
import { SectionHeading } from '../components/SectionHeading';
import { skillsData } from '../data/skills';
import { CornerMarks } from '../components/CornerMarks';

export const Skills = () => {
    return (
        <section id="skills" className="scroll-mt-20 py-20 md:py-24 border-b border-hairline relative">
            <SectionHeading
                sheetNumber="SHEET 03 / SKILLS"
                title="Skills & Tools"
                subtitle="Technologies I use across frontend interfaces, backend APIs, and deployment."
                annotation="TECH STACK"
            />

            <CornerMarks>
                <div className="border border-hairline-strong rounded-sm bg-canvas shadow-elevation dark:shadow-elevation-dark divide-y divide-hairline">
                    {skillsData.map((group, groupIdx) => (
                        <div key={group.title} className="p-5 sm:p-6 bg-paper">
                            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-semibold text-ink mb-3.5">
                                <span className="text-orange-700 dark:text-orange-400 font-bold">
                                    0{groupIdx + 1}.
                                </span>
                                <span>{group.title}</span>
                            </h3>

                            <ul className="flex flex-wrap gap-2">
                                {group.skills.map((skill) => (
                                    <li
                                        key={skill}
                                        className="px-3 py-1.5 rounded-sm bg-canvas border border-hairline text-xs font-mono text-ink"
                                    >
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </CornerMarks>
        </section>
    );
};
