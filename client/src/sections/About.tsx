// client/src/sections/About.tsx
import { SectionHeading } from '../components/SectionHeading';
import { CornerMarks } from '../components/CornerMarks';

export const About = () => {
    const engineeringPrinciples = [
        {
            num: '01',
            principle: 'MODULAR DECOMPOSITION',
            summary: 'Breaking complex user flows into atomic, single-responsibility React components with clean props interfaces.',
        },
        {
            num: '02',
            principle: 'DIMENSIONAL TOLERANCES',
            summary: 'Eliminating cumulative layout shifts and visual jank through rigid spacing tokens, fluid typography, and CSS Grid.',
        },
        {
            num: '03',
            principle: 'DETERMINISTIC STATE MACHINES',
            summary: 'Using strict TypeScript types and predictable state models so user interfaces transition without unhandled states.',
        },
        {
            num: '04',
            principle: 'ACCESSIBILITY AS SPECIFICATION',
            summary: 'Treating WCAG AA contrast, semantic HTML5, and keyboard focus states as mandatory safety standards, not optional polish.',
        },
    ];

    return (
        <section id="about" className="scroll-mt-20 py-20 md:py-24 border-b border-hairline relative">
            <SectionHeading
                sheetNumber="SHEET 01 / ABOUT"
                title="Engineering discipline applied to web interfaces."
                subtitle="The trajectory from mechanical systems to frontend architectures, and why first-principles problem solving matters."
                annotation="DISCIPLINE: MECHANICAL → FRONTEND"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Column 1: Personal Story & Transition Narrative (Col 7) */}
                <div className="lg:col-span-7 space-y-5 text-muted text-base leading-relaxed font-sans">
                    <p className="text-ink font-medium text-lg leading-snug">
                        I began my technical career with physical engineering—studying thermodynamics, mechanical design, and dynamic systems at Ladoke Akintola University of Technology.
                    </p>

                    <p>
                        When I transitioned into software development, I realized that modern user interfaces are fundamentally complex mechanical assemblies. A robust React component hierarchy functions just like a gearbox: every component has specific tolerances, distinct inputs, deterministic outputs, and failure modes that must be contained.
                    </p>

                    <p>
                        Instead of treating styling as arbitrary decoration, I treat frontend engineering as a discipline of precision. I prioritize semantic markup, scalable CSS tokens in Tailwind, predictable state transitions, and responsive fluid layouts that maintain structural integrity whether viewed on a 360px mobile device or a 4K desktop display.
                    </p>

                    <p>
                        Today, I collaborate with teams to ship clean, accessible, and maintainable web applications using React, Next.js, and TypeScript.
                    </p>

                    {/* Technical Parameter Summary Bar */}
                    <div className="pt-4 mt-6 border-t border-hairline grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-[11px]">
                        <div className="p-2.5 bg-canvas border border-hairline rounded-sm">
                            <span className="text-dim block text-[9px] uppercase tracking-wider">FOUNDATION</span>
                            <span className="text-ink font-semibold">B.Tech Mech. Eng.</span>
                        </div>
                        <div className="p-2.5 bg-canvas border border-hairline rounded-sm">
                            <span className="text-dim block text-[9px] uppercase tracking-wider">CORE FOCUS</span>
                            <span className="text-ink font-semibold">React & TypeScript</span>
                        </div>
                        <div className="p-2.5 bg-canvas border border-hairline rounded-sm col-span-2 sm:col-span-1">
                            <span className="text-dim block text-[9px] uppercase tracking-wider">LOCATION</span>
                            <span className="text-ink font-semibold">Lagos / Remote</span>
                        </div>
                    </div>
                </div>

                {/* Column 2: Engineering Principles in UI Construction (Col 5) */}
                <div className="lg:col-span-5">
                    <CornerMarks>
                        <div className="border border-hairline-strong rounded-sm bg-canvas p-6 shadow-elevation dark:shadow-elevation-dark space-y-4">
                            <div className="flex items-center justify-between pb-2 border-b border-hairline font-mono text-[10px] text-dim uppercase">
                                <span className="flex items-center gap-1.5 text-ink font-semibold">
                                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-none inline-block" />
                                    ENGINEERING STANDARDS
                                </span>
                                <span>DOC // QA-01</span>
                            </div>

                            <p className="font-mono text-xs text-muted leading-relaxed">
                                Guidelines enforced on every interface to maintain zero regression and predictable user experience:
                            </p>

                            <div className="space-y-3 pt-1">
                                {engineeringPrinciples.map((item) => (
                                    <div
                                        key={item.num}
                                        className="p-3 bg-paper border border-hairline rounded-sm hover:border-hairline-strong transition-colors"
                                    >
                                        <div className="flex items-baseline gap-2 mb-1">
                                            <span className="font-mono text-orange-500 text-[10px] font-bold">
                                                [{item.num}]
                                            </span>
                                            <h4 className="font-mono text-xs font-bold text-ink uppercase tracking-wide">
                                                {item.principle}
                                            </h4>
                                        </div>
                                        <p className="font-sans text-xs text-muted leading-relaxed pl-5">
                                            {item.summary}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-2 border-t border-hairline flex items-center justify-between font-mono text-[10px] text-dim">
                                <span>STANDARD // ISO-9241</span>
                                <span className="text-orange-500 font-semibold">COMPLIANT</span>
                            </div>
                        </div>
                    </CornerMarks>
                </div>
            </div>
        </section>
    );
};
