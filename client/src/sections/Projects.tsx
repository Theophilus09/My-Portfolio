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
                sheetNumber="SHEET 03 / PROJECTS"
                title="Case Studies & Interface Systems"
                subtitle="Detailed technical breakdowns of deployed web applications, e-commerce storefronts, and open-source contributions."
                annotation="CATALOG // PROD-RELEASE"
            />

            {/* Underlined Monospace Filter Tabs */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-8 pb-3 mb-8 border-b border-hairline font-mono text-xs uppercase tracking-wider">
                <span className="text-dim text-[11px] hidden sm:inline select-none">
                    FILTER BY SPEC //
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
                            className={`pb-2.5 transition-all text-xs flex items-center gap-1.5 cursor-pointer border-b-2 -mb-[13px] ${
                                isActive
                                    ? 'border-orange-500 text-ink font-semibold'
                                    : 'border-transparent text-muted hover:text-ink'
                            }`}
                        >
                            <span>{tab.label}</span>
                            <span
                                className={`text-[10px] px-1 py-0.2 rounded-sm ${
                                    isActive
                                        ? 'bg-orange-500/10 text-orange-600 dark:text-orange-400 font-bold'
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

            {/* Technical Footer Note */}
            <div className="mt-12 p-4 bg-canvas border border-hairline rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-muted">
                <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-500 inline-block" />
                    <span>Have custom architecture requirements or need a full source walkthrough?</span>
                </div>
                <a
                    href="#contact"
                    className="text-ink hover:text-orange-500 font-semibold underline decoration-hairline-strong underline-offset-4"
                >
                    Request technical demo ↗
                </a>
            </div>
        </section>
    );
};
