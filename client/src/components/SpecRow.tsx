// client/src/components/SpecRow.tsx
import React from 'react';

interface SpecRowProps {
    label: string;
    value: React.ReactNode;
    className?: string;
    monoValue?: boolean;
}

export const SpecRow: React.FC<SpecRowProps> = ({
    label,
    value,
    className = '',
    monoValue = true,
}) => {
    return (
        <div className={`flex items-baseline justify-between gap-4 py-2 border-b border-hairline text-xs ${className}`}>
            <span className="font-mono text-muted uppercase tracking-wider shrink-0 text-xs">
                {label}
            </span>
            <span className="h-px border-b border-dotted border-hairline flex-1 mx-2 hidden sm:inline-block" aria-hidden="true" />
            <span
                className={`text-ink font-medium text-right ${
                    monoValue ? 'font-mono text-xs' : 'font-sans text-xs'
                }`}
            >
                {value}
            </span>
        </div>
    );
};

