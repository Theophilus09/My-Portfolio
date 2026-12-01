// client/src/sections/Projects.tsx
import { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectRow } from '../components/ProjectRow';
import { projectsData } from '../data/projects';
import { type ProjectCategory } from '../types';

const FILTER_TABS: { label: string; value: ProjectCategory }[] = [
    { label: 'ALL', value: 'All' },
    { label: 'FULL-STACK', value: 'Full-Stack' },
    { label: 'FRONTEND', value: 'Frontend' },
    { label: 'OPEN SOURCE', value: 'Open Source' },
];

export const Projects = () => {
    const [activeTab, setActiveTab] = useState<ProjectCategory>('All');

    const filteredProjects =
        activeTab === 'All'
            ? projectsData
            : projectsData.filter((project) => project.category === activeTab);

    return (
        <section id="projects" className="scroll-mt-20 py-20 md:py-24 border-b border-hairline relative">
            <SectionHeading
                sheetNumber="SHEET 01 / PROJECTS"
                title="Projects"
                subtitle="Selected full-stack, frontend, and open-source web applications with live demos and source repositories."
                annotation="SELECTED WORK"
            />

            {/* Underlined Monospace Filter Tabs */}
            <div
                role="group"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-6 sm:gap-8 pb-3 mb-8 border-b border-hairline font-mono text-xs uppercase tracking-wider"
            >
                <span className="text-dim text-xs hidden sm:inline select-none">
                    FILTER //
                </span>
                {FILTER_TABS.map((tab) => {
                    const isActive = activeTab === tab.value;
                    const count =
                        tab.value === 'All'
                            ? projectsData.length
                            : projectsData.filter((p) => p.category === tab.value).length;

                    return (
                        <button
                            key={tab.value}
                            onClick={() => setActiveTab(tab.value)}
                            type="button"
                            aria-pressed={isActive}
                            className={`pb-2.5 transition-all text-xs flex items-center gap-1.5 cursor-pointer border-b-2 -mb-[13px] ${
                                isActive
                                    ? 'border-orange-700 dark:border-orange-500 text-ink font-semibold'
                                    : 'border-transparent text-muted hover:text-ink'
                            }`}
                        >
                            <span>{tab.label}</span>
                            <span
                                className={`text-xs px-1 py-0.2 rounded-sm ${
                                    isActive
                                        ? 'bg-orange-700/10 text-orange-700 dark:bg-orange-500/15 dark:text-orange-400 font-bold'
                                        : 'text-dim'
                                }`}
                            >
                                [{count}]
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Alternating Project Case Study Rows */}
            <div className="space-y-4">
                {filteredProjects.map((project, index) => (
                    <ProjectRow key={project.id} project={project} index={index} />
                ))}
            </div>

            {/* Footer Note */}
            <div className="mt-12 p-4 bg-canvas border border-hairline rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-muted">
                <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-700 dark:bg-orange-500 inline-block" aria-hidden="true" />
                    <span>Want to discuss any of these projects or walk through the code?</span>
                </div>
                <a
                    href="#contact"
                    className="text-ink hover:text-orange-700 dark:hover:text-orange-400 font-semibold underline decoration-hairline-strong underline-offset-4"
                >
                    Get in touch ↗
                </a>
            </div>
        </section>
    );
};
