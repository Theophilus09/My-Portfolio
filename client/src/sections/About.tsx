// client/src/sections/About.tsx
import { SectionHeading } from '../components/SectionHeading';
import { CornerMarks } from '../components/CornerMarks';

export const About = () => {
    const workingHabits = [
        {
            num: '01',
            title: 'Reusable components',
            summary: 'Breaking interfaces into focused React components with clear props so pages stay easy to extend and maintain.',
        },
        {
            num: '02',
            title: 'Responsive layouts tested across browsers',
            summary: 'Building layouts with CSS Grid, Flexbox and Tailwind CSS and checking how they behave on mobile and desktop screens.',
        },
        {
            num: '03',
            title: 'Clear Git workflow with code review',
            summary: 'Working on dedicated branches, writing readable pull requests, and collaborating through peer code reviews.',
        },
    ];

    return (
        <section id="about" className="scroll-mt-20 py-20 md:py-24 border-b border-hairline relative">
            <SectionHeading
                sheetNumber="SHEET 04 / ABOUT"
                title="About"
                subtitle="From mechanical engineering to building web applications with React and Node.js."
                annotation="BACKGROUND"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Column 1: Background Story (Col 7) */}
                <div className="lg:col-span-7 space-y-5 text-muted text-base leading-relaxed font-sans">
                    <p className="text-ink font-medium text-lg leading-snug">
                        I studied Mechanical Engineering at Ladoke Akintola University of Technology (LAUTECH), graduating in December 2024. That training taught me how to diagnose problems methodically and write clear technical documentation.
                    </p>

                    <p>
                        Since moving into software development, I have focused on frontend work with React, TypeScript and Tailwind CSS while growing into full-stack projects backed by Node.js, Express, MongoDB Atlas and Supabase.
                    </p>

                    <p>
                        I enjoy working with teams through pull requests and code reviews, turning product ideas into clean, responsive interfaces and dependable APIs.
                    </p>

                    {/* Quick Facts Bar */}
                    <div className="pt-4 mt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                        <div className="p-3 bg-canvas border border-hairline rounded-sm">
                            <span className="text-dim block text-xs uppercase tracking-wider">Background</span>
                            <span className="text-ink font-semibold">B.Tech Mech. Eng.</span>
                        </div>
                        <div className="p-3 bg-canvas border border-hairline rounded-sm">
                            <span className="text-dim block text-xs uppercase tracking-wider">Focus</span>
                            <span className="text-ink font-semibold">React &amp; Node.js</span>
                        </div>
                        <div className="p-3 bg-canvas border border-hairline rounded-sm">
                            <span className="text-dim block text-xs uppercase tracking-wider">Location</span>
                            <span className="text-ink font-semibold">Lagos / Remote</span>
                        </div>
                    </div>
                </div>

                {/* Column 2: 3 Habits Card (Col 5) */}
                <div className="lg:col-span-5">
                    <CornerMarks>
                        <div className="border border-hairline-strong rounded-sm bg-canvas p-6 shadow-elevation dark:shadow-elevation-dark space-y-4">
                            <div className="flex items-center justify-between pb-2 border-b border-hairline font-mono text-xs text-dim uppercase">
                                <span className="flex items-center gap-1.5 text-ink font-semibold">
                                    <span className="w-1.5 h-1.5 bg-orange-700 dark:bg-orange-500 rounded-none inline-block" aria-hidden="true" />
                                    HOW I WORK
                                </span>
                            </div>

                            <div className="space-y-3 pt-1">
                                {workingHabits.map((item) => (
                                    <div
                                        key={item.num}
                                        className="p-3.5 bg-paper border border-hairline rounded-sm hover:border-hairline-strong transition-colors"
                                    >
                                        <div className="flex items-baseline gap-2 mb-1">
                                            <span className="font-mono text-orange-700 dark:text-orange-400 text-xs font-bold">
                                                [{item.num}]
                                            </span>
                                            <h3 className="font-mono text-xs font-bold text-ink uppercase tracking-wide">
                                                {item.title}
                                            </h3>
                                        </div>
                                        <p className="font-sans text-xs text-muted leading-relaxed pl-6">
                                            {item.summary}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CornerMarks>
                </div>
            </div>
        </section>
    );
};
