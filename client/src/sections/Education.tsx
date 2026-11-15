// client/src/sections/Education.tsx
import { SectionHeading } from '../components/SectionHeading';
import { educationData } from '../data/education';
import { CornerMarks } from '../components/CornerMarks';

export const Education = () => {
    const edu = educationData[0];

    return (
        <section id="education" className="scroll-mt-20 py-20 md:py-24 border-b border-hairline relative">
            <SectionHeading
                sheetNumber="SHEET 05 / EDUCATION"
                title="Academic Qualifications & Discipline"
                subtitle="Formal university engineering training integrating analytical problem solving, thermodynamics, and computational modeling."
                annotation="CREDENTIALS // ACCREDITED"
            />

            <div className="max-w-4xl mx-auto">
                <CornerMarks>
                    {/* Drawing Title-Block Box */}
                    <div className="border border-hairline-strong rounded-sm bg-canvas shadow-elevation dark:shadow-elevation-dark overflow-hidden">
                        {/* Title Block Top Ribbon */}
                        <div className="flex items-center justify-between px-4 py-2.5 bg-canvas-subtle border-b border-hairline-strong font-mono text-[10px] text-muted uppercase tracking-wider select-none">
                            <span className="flex items-center gap-1.5 font-semibold text-ink">
                                <span className="w-1.5 h-1.5 bg-orange-500 rounded-none inline-block" />
                                DRAWING TITLE BLOCK // FORMAL ENGINEERING DEGREE
                            </span>
                            <span>CERTIFICATE ID: LAU-ME-2024</span>
                        </div>

                        {/* Title Block Grid Cells */}
                        <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-hairline bg-paper">
                            {/* Qualification & Course (Col 7) */}
                            <div className="md:col-span-7 p-6 sm:p-8 space-y-4">
                                <span className="font-mono text-[10px] uppercase text-dim tracking-widest block">
                                    DEGREE CONFERRED //
                                </span>
                                <div>
                                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-ink tracking-tight">
                                        {edu.course}
                                    </h3>
                                    <p className="text-orange-600 dark:text-orange-400 font-mono text-sm font-semibold mt-1">
                                        {edu.qualification}
                                    </p>
                                </div>

                                <div className="pt-2 border-t border-hairline text-sm text-muted font-sans space-y-1">
                                    <p className="text-ink font-medium">
                                        {edu.institution}
                                    </p>
                                    <p className="text-xs text-dim font-mono">
                                        {edu.location || 'Ogbomoso, Nigeria'}
                                    </p>
                                </div>
                            </div>

                            {/* Metadata & Status (Col 5) */}
                            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-canvas/40 space-y-4 font-mono text-xs">
                                <div className="space-y-3">
                                    <div>
                                        <span className="text-[10px] text-dim uppercase tracking-wider block">
                                            STATUS // CONFERRED
                                        </span>
                                        <span className="text-ink font-semibold">
                                            {edu.period}
                                        </span>
                                    </div>

                                    <div>
                                        <span className="text-[10px] text-dim uppercase tracking-wider block">
                                            CURRICULUM RIGOR
                                        </span>
                                        <span className="text-muted text-[11px]">
                                            Mathematics, Thermodynamics, Materials, Control Systems
                                        </span>
                                    </div>
                                </div>

                                <div className="pt-3 border-t border-hairline flex items-center justify-between text-[10px] text-dim">
                                    <span>ACCREDITATION</span>
                                    <span className="text-ink font-bold">NUC APPROVED</span>
                                </div>
                            </div>
                        </div>

                        {/* Capstone Project Section */}
                        {edu.capstone && (
                            <div className="p-6 bg-canvas border-t border-hairline-strong font-mono text-xs space-y-1.5">
                                <div className="flex items-center gap-2 text-ink font-semibold text-[11px] uppercase tracking-wider">
                                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-none inline-block" />
                                    <span>ENGINEERING CAPSTONE THESIS</span>
                                </div>
                                <p className="font-sans text-muted text-sm leading-relaxed pl-3.5 border-l border-orange-500/60">
                                    {edu.capstone}
                                </p>
                            </div>
                        )}
                    </div>
                </CornerMarks>
            </div>
        </section>
    );
};
