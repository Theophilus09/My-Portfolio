// client/src/components/SectionHeading.tsx
import React from 'react';

interface SectionHeadingProps {
    sheetNumber: string; // e.g. "SHEET 01 / ABOUT"
    title: string;
    subtitle?: string;
    annotation?: string; // Optional technical drawing note, e.g. "SCALE: 1:1" or "REF: ARCH-2026"
    align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
    sheetNumber,
    title,
    subtitle,
    annotation = 'REV. 02 // APPROVED FOR PROD',
    align = 'left',
}) => {
    return (
        <div
            className={`mb-12 md:mb-16 ${
                align === 'center' ? 'text-center mx-auto' : 'text-left'
            } max-w-4xl relative`}
        >
            {/* Top Sheet Label Bar with hairline divider */}
            <div className="flex items-center justify-between gap-4 pb-2 mb-3 border-b border-hairline font-mono text-xs uppercase tracking-blueprint text-muted select-none">
                <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-700 dark:bg-orange-500 rounded-none inline-block" aria-hidden="true" />
                    <span className="font-semibold text-ink">{sheetNumber}</span>
                </div>
                {annotation && (
                    <span className="text-xs text-dim hidden sm:inline">
                        [{annotation}]
                    </span>
                )}
            </div>

            {/* Display Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-ink mb-3 leading-[1.15]">
                {title}
            </h2>

            {/* Subtitle / Drawing Scope */}
            {subtitle && (
                <p className="text-muted text-base sm:text-lg leading-relaxed max-w-2xl font-sans">
                    {subtitle}
                </p>
            )}
        </div>
    );
};
