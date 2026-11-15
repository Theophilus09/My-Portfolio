// client/src/sections/Experience.tsx
import { SectionHeading } from '../components/SectionHeading';
import { experienceData } from '../data/experience';
import { MapPin, Calendar, Check } from 'lucide-react';
import { CornerMarks } from '../components/CornerMarks';

export const Experience = () => {
    return (
        <section id="experience" className="scroll-mt-20 py-20 md:py-24 border-b border-hairline relative">
            <SectionHeading
                sheetNumber="SHEET 04 / EXPERIENCE"
                title="Engineering Experience & History"
                subtitle="Practical software engineering roles and internships applying component architecture, responsive design, and version-controlled collaboration."
                annotation="CHRONOLOGY // 2023–2026"
            />

            {/* Vertical Timeline with Thin Orange Line */}
            <div className="relative max-w-4xl mx-auto pl-6 sm:pl-10 before:absolute before:left-2.5 sm:before:left-3 before:top-3 before:bottom-3 before:w-px before:bg-orange-500 space-y-12">
                {experienceData.map((item, index) => (
                    <div key={item.id} className="relative group">
                        {/* Timeline Node - Engineering Tick Mark */}
                        <div className="absolute -left-6 sm:-left-10 top-5 flex items-center justify-center">
                            <span className="w-2.5 h-2.5 bg-paper border-2 border-orange-500 rounded-none inline-block shadow-sm group-hover:scale-125 transition-transform" />
                        </div>

                        {/* Experience Entry Box */}
                        <CornerMarks>
                            <div className="p-6 sm:p-8 rounded-sm bg-canvas border border-hairline-strong shadow-elevation dark:shadow-elevation-dark space-y-5">
                                {/* Header: Role, Company, Period, Location */}
                                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-hairline">
                                    <div>
                                        <div className="flex items-center gap-2 font-mono text-[10px] text-dim uppercase tracking-wider mb-1">
                                            <span>ENTRY // 0{index + 1}</span>
                                            <span>•</span>
                                            <span className="text-orange-500 font-semibold">{item.employmentType}</span>
                                        </div>
                                        <h3 className="text-xl sm:text-2xl font-display font-bold text-ink tracking-tight">
                                            {item.role}
                                        </h3>
                                        <p className="text-muted font-sans text-sm font-medium mt-0.5">
                                            {item.company}
                                        </p>
                                    </div>

                                    {/* Dates & Location */}
                                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted pt-1 sm:pt-0">
                                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-paper border border-hairline rounded-sm">
                                            <Calendar className="w-3 h-3 text-orange-500" />
                                            {item.period}
                                        </span>
                                        <span className="inline-flex items-center gap-1.5 text-dim text-[11px]">
                                            <MapPin className="w-3 h-3" />
                                            {item.location}
                                        </span>
                                    </div>
                                </div>

                                {/* Impact Bullet Points */}
                                <div className="space-y-2 font-sans text-sm text-muted">
                                    <p className="font-mono text-[10px] uppercase tracking-wider text-dim">
                                        SCOPE & KEY IMPACT //
                                    </p>
                                    <ul className="space-y-2 pl-1">
                                        {item.highlights.map((point, ptIdx) => (
                                            <li key={ptIdx} className="flex items-start gap-2.5">
                                                <Check className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-1" />
                                                <span className="leading-relaxed">{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Stack Tags */}
                                <div className="pt-4 border-t border-hairline flex flex-wrap items-center gap-1.5">
                                    <span className="text-[10px] font-mono text-dim uppercase mr-2">
                                        TOOLCHAIN //
                                    </span>
                                    {item.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-2 py-0.5 text-[11px] font-mono rounded-sm bg-paper border border-hairline text-muted"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </CornerMarks>
                    </div>
                ))}
            </div>
        </section>
    );
};
