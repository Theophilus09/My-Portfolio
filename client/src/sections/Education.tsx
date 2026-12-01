// client/src/sections/Education.tsx
import { SectionHeading } from '../components/SectionHeading';
import { educationData } from '../data/education';
import { CornerMarks } from '../components/CornerMarks';

export const Education = () => {
    const edu = educationData[0];

    return (
        <section id="education" className="scroll-mt-20 py-16 md:py-20 border-b border-hairline relative">
            <SectionHeading
                sheetNumber="SHEET 05 / EDUCATION"
                title="Education"
                annotation="DEGREE"
            />

            <div className="max-w-4xl">
                <CornerMarks>
                    <div className="border border-hairline-strong rounded-sm bg-canvas p-5 sm:p-6 shadow-elevation dark:shadow-elevation-dark space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-hairline">
                            <div>
                                <h3 className="text-xl sm:text-2xl font-display font-bold text-ink tracking-tight">
                                    {edu.qualification} in {edu.course}
                                </h3>
                                <p className="text-sm text-muted font-sans mt-0.5">
                                    {edu.institution}
                                </p>
                            </div>

                            <div className="font-mono text-xs text-muted sm:text-right shrink-0">
                                <p className="text-ink font-semibold">{edu.period}</p>
                                <p className="text-dim">{edu.location || 'Ogbomoso, Nigeria'}</p>
                            </div>
                        </div>

                        {edu.capstone && (
                            <p className="text-sm text-muted font-sans leading-relaxed">
                                <span className="font-mono text-xs uppercase tracking-wider font-semibold text-ink mr-2">
                                    Capstone:
                                </span>
                                {edu.capstone}
                            </p>
                        )}
                    </div>
                </CornerMarks>
            </div>
        </section>
    );
};
