// client/src/components/DimensionLine.tsx
import React from 'react';

interface DimensionLineProps {
    orientation: 'horizontal' | 'vertical';
    label: string;
    className?: string;
}

export const DimensionLine: React.FC<DimensionLineProps> = ({
    orientation,
    label,
    className = '',
}) => {
    if (orientation === 'horizontal') {
        return (
            <div
                aria-hidden="true"
                className={`flex items-center gap-1 font-mono text-[9px] text-dim select-none tracking-wider ${className}`}
            >
                <span className="w-1.5 h-1.5 border-l border-t border-dim rotate-[-45deg] inline-block -mr-0.5" />
                <span className="h-px bg-hairline-strong flex-1" />
                <span className="px-1 text-muted uppercase whitespace-nowrap bg-paper">
                    {label}
                </span>
                <span className="h-px bg-hairline-strong flex-1" />
                <span className="w-1.5 h-1.5 border-r border-t border-dim rotate-[45deg] inline-block -ml-0.5" />
            </div>
        );
    }

    return (
        <div
            aria-hidden="true"
            className={`flex flex-col items-center gap-1 font-mono text-[9px] text-dim select-none tracking-wider ${className}`}
        >
            <span className="w-1.5 h-1.5 border-l border-t border-dim rotate-[45deg] inline-block -mb-0.5" />
            <span className="w-px bg-hairline-strong flex-1" />
            <span className="py-0.5 text-muted uppercase whitespace-nowrap bg-paper [writing-mode:vertical-lr] rotate-180">
                {label}
            </span>
            <span className="w-px bg-hairline-strong flex-1" />
            <span className="w-1.5 h-1.5 border-r border-b border-dim rotate-[45deg] inline-block -mt-0.5" />
        </div>
    );
};

