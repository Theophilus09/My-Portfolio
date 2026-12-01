// client/src/components/ProjectRow.tsx
import React from 'react';
import { ExternalLink, Check } from 'lucide-react';
import { GithubIcon } from './Icons';
import { BrowserFrame } from './BrowserFrame';
import { CornerMarks } from './CornerMarks';
import type { Project } from '../types';

interface ProjectRowProps {
    project: Project;
    index: number;
}

export const ProjectRow: React.FC<ProjectRowProps> = ({ project, index }) => {
    const isEven = index % 2 === 0;

    return (
        <div className="py-12 md:py-16 border-b border-hairline last:border-b-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Browser Mockup Column (order depends on alternating index on desktop) */}
                <div
                    className={`lg:col-span-7 ${
                        isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                >
                    <CornerMarks>
                        <BrowserFrame
                            imageSrc={project.image}
                            expectedPath={project.expectedScreenshotPath}
                            projectTitle={project.title}
                            url={project.liveUrl}
                        />
                    </CornerMarks>
                </div>

                {/* Project Details Column */}
                <div
                    className={`lg:col-span-5 space-y-4 text-left ${
                        isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                >
                    {/* Identification / Number Header */}
                    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider select-none">
                        <span className="text-orange-700 dark:text-orange-400 font-bold">
                            FIG. {project.number}
                        </span>
                        <span className="text-dim">//</span>
                        <span className="text-muted px-1.5 py-0.5 bg-canvas border border-hairline rounded-sm">
                            {project.category}
                        </span>
                        {project.featured && (
                            <span className="text-xs text-orange-700 dark:text-orange-400 font-semibold">
                                [FEATURED]
                            </span>
                        )}
                    </div>

                    {/* Project Title */}
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-ink tracking-tight">
                        {project.title}
                    </h3>

                    {/* Concise Description */}
                    <p className="text-muted text-sm sm:text-base leading-relaxed font-sans">
                        {project.description}
                    </p>

                    {/* Problem & Hardest Part (hidden when empty) */}
                    {(project.problem || project.hardestPart) && (
                        <div className="space-y-2 text-xs font-sans">
                            {project.problem && (
                                <div className="p-3 bg-paper rounded-sm border border-hairline">
                                    <span className="font-mono text-xs uppercase tracking-wider font-semibold text-ink block mb-0.5">
                                        Problem
                                    </span>
                                    <p className="text-muted leading-relaxed">{project.problem}</p>
                                </div>
                            )}
                            {project.hardestPart && (
                                <div className="p-3 bg-paper rounded-sm border border-hairline">
                                    <span className="font-mono text-xs uppercase tracking-wider font-semibold text-ink block mb-0.5">
                                        Hardest part
                                    </span>
                                    <p className="text-muted leading-relaxed">{project.hardestPart}</p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* What I Built - Engineering Bullet Points */}
                    <div className="p-3.5 bg-canvas rounded-sm border border-hairline space-y-2">
                        <p className="font-mono text-xs uppercase tracking-wider font-semibold text-ink flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 bg-orange-700 dark:bg-orange-500 rounded-none inline-block" aria-hidden="true" />
                            WHAT I BUILT
                        </p>
                        <ul className="space-y-1.5 font-sans text-xs text-muted">
                            {project.whatIBuilt.map((point, ptIdx) => (
                                <li key={ptIdx} className="flex items-start gap-2">
                                    <Check className="w-3.5 h-3.5 text-orange-700 dark:text-orange-400 shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Stack Tags */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-2 py-0.5 rounded-sm bg-paper border border-hairline text-xs font-mono text-muted"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-wrap items-center gap-3 pt-3">
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${project.title} live preview`}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-orange-700 hover:bg-orange-800 dark:bg-orange-500 dark:hover:bg-orange-400 text-white dark:text-[#0E0E0C] font-mono text-xs uppercase tracking-wider font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-sm"
                            >
                                <span>Live Preview</span>
                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                        )}

                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${project.title} source code on GitHub`}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-hairline hover:border-hairline-strong bg-paper hover:bg-canvas text-ink font-mono text-xs uppercase tracking-wider transition-colors"
                            >
                                <GithubIcon className="w-3.5 h-3.5 text-muted" />
                                <span>Source Code</span>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

