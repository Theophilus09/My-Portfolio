// client/src/sections/Skills.tsx
import { SectionHeading } from '../components/SectionHeading';
import { skillsData } from '../data/skills';
import { CornerMarks } from '../components/CornerMarks';

export const Skills = () => {
    return (
        <section id="skills" className="scroll-mt-20 py-20 md:py-24 border-b border-hairline relative">
            <SectionHeading
                sheetNumber="SHEET 02 / STACK"
                title="Technical Specifications & Tooling"
                subtitle="A transparent breakdown of the languages, libraries, layout engines, and delivery systems in my daily production workflow."
                annotation="SCHEDULE // SYS-SPEC-2026"
            />

            {/* Compact Table-Style Grouped Specification Layout */}
            <CornerMarks>
                <div className="border border-hairline-strong rounded-sm bg-canvas shadow-elevation dark:shadow-elevation-dark overflow-hidden">
                    {/* Master Table Header */}
                    <div className="grid grid-cols-12 px-4 py-3 bg-canvas-subtle border-b border-hairline-strong font-mono text-[10px] text-muted uppercase tracking-wider select-none">
                        <span className="col-span-4 sm:col-span-3 font-semibold text-ink">SPECIFICATION / TECH</span>
                        <span className="col-span-8 sm:col-span-7">APPLICATION SCOPE & ARCHITECTURE</span>
                        <span className="col-span-2 hidden sm:inline text-right text-dim">DISCIPLINE</span>
                    </div>

                    {/* Group Sections */}
                    <div className="divide-y divide-hairline">
                        {skillsData.map((group, groupIdx) => (
                            <div key={group.title} className="p-0">
                                {/* Group Category Header Band */}
                                <div className="flex items-center justify-between px-4 py-2 bg-paper/60 border-b border-hairline font-mono text-[11px] text-ink uppercase tracking-wider font-semibold">
                                    <div className="flex items-center gap-2">
                                        <span className="text-orange-500 font-bold">
                                            0{groupIdx + 1}.
                                        </span>
                                        <span>{group.title}</span>
                                    </div>
                                    <span className="text-[10px] text-dim font-normal hidden sm:inline">
                                        {group.description}
                                    </span>
                                </div>

                                {/* Table Rows for this Group */}
                                <div className="divide-y divide-hairline/60 bg-paper">
                                    {group.skills.map((skill) => (
                                        <div
                                            key={skill.name}
                                            className="grid grid-cols-12 px-4 py-3 items-baseline hover:bg-canvas/50 transition-colors text-xs"
                                        >
                                            {/* Tech Name */}
                                            <div className="col-span-12 sm:col-span-3 font-mono font-semibold text-ink mb-1 sm:mb-0">
                                                {skill.name}
                                            </div>

                                            {/* Scope & Details */}
                                            <div className="col-span-10 sm:col-span-7 text-muted font-sans leading-relaxed">
                                                {skill.detail}
                                            </div>

                                            {/* Discipline Tag */}
                                            <div className="col-span-2 hidden sm:flex justify-end font-mono text-[10px] text-dim uppercase">
                                                <span>SPEC // OK</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom Calibration Strip */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 py-2.5 bg-canvas-subtle border-t border-hairline-strong font-mono text-[10px] text-dim gap-2 select-none">
                        <span>TABLE // STACK-01 // PRODUCTION ARSENAL</span>
                        <div className="flex items-center gap-4">
                            <span>TOTAL ENTRIES: 15</span>
                            <span className="text-orange-500 font-semibold">MODERN ECOSYSTEM</span>
                        </div>
                    </div>
                </div>
            </CornerMarks>
        </section>
    );
};
