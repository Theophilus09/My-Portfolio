// client/src/components/BrowserFrame.tsx
import React, { useState } from 'react';
import { ExternalLink, Compass } from 'lucide-react';

interface BrowserFrameProps {
    imageSrc?: string;
    expectedPath: string;
    projectTitle: string;
    url?: string;
    className?: string;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
    imageSrc,
    expectedPath,
    projectTitle,
    url,
    className = '',
}) => {
    // Check for explicit imageSrc or try the expected screenshot path
    const candidateSrc = imageSrc || expectedPath;
    const [imgFailed, setImgFailed] = useState(!candidateSrc);

    // Format display URL for the address bar
    const displayUrl = url
        ? url.replace(/^https?:\/\//, '').replace(/\/$/, '')
        : `app.theophilus.dev/${projectTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

    return (
        <div
            className={`border border-hairline-strong rounded-sm bg-canvas overflow-hidden shadow-elevation dark:shadow-elevation-dark transition-all duration-200 ${className}`}
        >
            {/* Browser Window Header */}
            <div className="flex items-center justify-between px-3 py-2 bg-canvas-subtle border-b border-hairline text-[10px] font-mono select-none">
                {/* Window Controls */}
                <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full border border-hairline bg-paper inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full border border-hairline bg-paper inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full border border-hairline bg-paper inline-block" />
                </div>

                {/* Minimal Address Bar */}
                <div className="flex-1 max-w-xs mx-3 px-2 py-0.5 rounded-sm bg-paper border border-hairline text-dim flex items-center justify-between truncate">
                    <span className="truncate text-ink">{displayUrl}</span>
                    {url && <ExternalLink className="w-2.5 h-2.5 ml-1 shrink-0 text-muted" />}
                </div>

                {/* Dimension / Viewport Spec */}
                <span className="text-dim text-[9px] hidden sm:inline uppercase">
                    1440 × 900 // 100%
                </span>
            </div>

            {/* Frame Viewport Area (16:10 aspect ratio, object-cover) */}
            <div className="relative aspect-[16/10] bg-paper overflow-hidden flex items-center justify-center">
                {!imgFailed && candidateSrc ? (
                    <img
                        src={candidateSrc}
                        alt={`${projectTitle} user interface screenshot - responsive layout and interactive design`}
                        loading="lazy"
                        decoding="async"
                        onError={() => setImgFailed(true)}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                ) : (
                    /* Technical Blueprint Schematic Placeholder */
                    <div className="w-full h-full p-6 flex flex-col justify-between bg-blueprint-grid relative select-none">
                        {/* Blueprint Registration Marks */}
                        <div className="flex items-center justify-between font-mono text-[9px] text-dim uppercase">
                            <span>SEC // VIEWPORT-A</span>
                            <span>SCALE // 1:1</span>
                        </div>

                        {/* Center Blueprint Annotation */}
                        <div className="text-center my-auto px-4 py-6 border border-dashed border-hairline rounded-sm bg-canvas/40 max-w-sm mx-auto">
                            <Compass className="w-6 h-6 text-orange-500 mx-auto mb-2 opacity-80" />
                            <p className="font-mono text-xs font-semibold text-ink uppercase tracking-wider mb-1">
                                {projectTitle}
                            </p>
                            <p className="font-mono text-[10px] text-dim mb-3">
                                [SCHEMATIC VIEW // WIREFRAME]
                            </p>
                            <div className="px-2 py-1 bg-paper border border-hairline text-[10px] font-mono text-muted text-left break-all">
                                <span className="text-orange-500 font-semibold">ASSET SLOT:</span> {expectedPath}
                            </div>
                        </div>

                        {/* Bottom Status Rule */}
                        <div className="flex items-center justify-between font-mono text-[9px] text-dim">
                            <span className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-orange-500 inline-block" />
                                SPECIFICATION COMPLETE
                            </span>
                            <span>TOLERANCE ±0.00</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
