// client/src/components/CornerMarks.tsx
import React from 'react';

interface CornerMarksProps {
    className?: string;
    children: React.ReactNode;
}

export const CornerMarks: React.FC<CornerMarksProps> = ({ className = '', children }) => {
    return (
        <div className={`relative ${className}`}>
            {/* Top-Left Registration Mark */}
            <span
                aria-hidden="true"
                className="absolute -top-1.5 -left-1.5 font-mono text-[10px] text-dim select-none pointer-events-none"
            >
                +
            </span>
            {/* Top-Right Registration Mark */}
            <span
                aria-hidden="true"
                className="absolute -top-1.5 -right-1.5 font-mono text-[10px] text-dim select-none pointer-events-none"
            >
                +
            </span>
            {/* Bottom-Left Registration Mark */}
            <span
                aria-hidden="true"
                className="absolute -bottom-1.5 -left-1.5 font-mono text-[10px] text-dim select-none pointer-events-none"
            >
                +
            </span>
            {/* Bottom-Right Registration Mark */}
            <span
                aria-hidden="true"
                className="absolute -bottom-1.5 -right-1.5 font-mono text-[10px] text-dim select-none pointer-events-none"
            >
                +
            </span>

            {children}
        </div>
    );
};

