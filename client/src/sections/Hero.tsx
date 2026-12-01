// client/src/sections/Hero.tsx
import { useState } from 'react';
import { ArrowDown, FileDown } from 'lucide-react';
import {
    GithubIcon,
    LinkedinIcon,
    XIcon,
    WhatsappIcon,
    TelegramIcon,
    InstagramIcon,
} from '../components/Icons';
import { resumeUrl, socials } from '../data';
import { CornerMarks } from '../components/CornerMarks';

export const Hero = () => {
    const [imageError, setImageError] = useState(false);

    const socialChannels = [
        { name: 'GitHub', url: socials.github, icon: GithubIcon, handle: 'Theophilus09' },
        { name: 'LinkedIn', url: socials.linkedin, icon: LinkedinIcon, handle: 'theophilus-ajibade-022040348' },
        { name: 'X', url: socials.twitter, icon: XIcon, handle: '@TheoAjibade44' },
        { name: 'WhatsApp', url: socials.whatsapp, icon: WhatsappIcon, handle: '+2348120271910' },
        { name: 'Telegram', url: socials.telegram, icon: TelegramIcon, handle: '+2348120271910' },
        { name: 'Instagram', url: socials.instagram, icon: InstagramIcon, handle: '@ajibade_theophilus' },
    ];

    return (
        <section
            id="home"
            className="scroll-mt-20 relative pt-24 pb-16 md:pt-32 md:pb-24 border-b border-hairline"
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Left Column: Voice, Discipline & Action Controls (Col 7) */}
                <div className="lg:col-span-7 space-y-6 text-left">
                    {/* Availability line */}
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-muted border border-hairline px-3 py-1.5 bg-canvas rounded-sm">
                        <span className="w-2 h-2 bg-orange-500 rounded-none inline-block shrink-0" aria-hidden="true" />
                        <span className="text-ink font-medium">
                            Available for full-time roles, remote or Lagos (hybrid/on-site)
                        </span>
                    </div>

                    {/* Headline */}
                    <div className="space-y-2">
                        <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-display font-bold tracking-tight text-ink leading-[1.12]">
                            I build responsive web apps with React, and the APIs behind them.
                        </h1>
                    </div>

                    {/* Short Concise Paragraph */}
                    <p className="text-muted text-base sm:text-lg leading-relaxed max-w-xl font-sans">
                        Frontend developer growing into full-stack, based in Lagos. Mechanical engineering graduate who brings careful troubleshooting and clear documentation to React, Node.js and MongoDB projects.
                    </p>

                    {/* Dual Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                        {/* Primary Button */}
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-orange-500 hover:bg-orange-600 text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-sm group"
                        >
                            <span>View Projects</span>
                            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
                        </a>

                        {/* Secondary Button */}
                        <a
                            href={resumeUrl}
                            download="Theophilus_Taiwo_Ajibade_CV.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-hairline-strong hover:border-ink bg-canvas hover:bg-canvas-subtle text-ink font-mono text-xs uppercase tracking-wider font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0"
                            title="Download Theophilus Taiwo Ajibade CV (PDF)"
                        >
                            <FileDown className="w-3.5 h-3.5 text-orange-500" />
                            <span>Download CV</span>
                        </a>
                    </div>

                    {/* Socials Row Below */}
                    <div className="pt-6 border-t border-hairline">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs">
                            <span className="text-[10px] text-dim uppercase tracking-widest mr-1">
                                CHANNELS //
                            </span>
                            {socialChannels.map((item) => {
                                const IconComponent = item.icon;
                                return (
                                    <a
                                        key={item.name}
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={item.name}
                                        title={`${item.name}: ${item.handle}`}
                                        className="inline-flex items-center gap-1.5 py-1 px-2 text-muted hover:text-orange-500 hover:bg-canvas rounded-sm border border-transparent hover:border-hairline transition-colors text-[11px]"
                                    >
                                        <IconComponent className="w-3.5 h-3.5 shrink-0" />
                                        <span className="hidden sm:inline">{item.name}</span>
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Right Column: Framed Portrait Card (Col 5) */}
                <div className="lg:col-span-5 flex flex-col items-center justify-center">
                    <div className="relative w-full max-w-sm">
                        <CornerMarks className="w-full">
                            <div className="border border-hairline-strong rounded-sm bg-canvas p-3 shadow-elevation dark:shadow-elevation-dark">
                                {/* Blueprint Card Header */}
                                <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-hairline font-mono text-xs text-dim uppercase select-none">
                                    <span>PORTRAIT</span>
                                    <span>LAGOS, NG</span>
                                </div>

                                {/* Photo Container */}
                                <div className="relative aspect-[4/5] bg-paper overflow-hidden border border-hairline rounded-sm">
                                    {!imageError ? (
                                        <img
                                            src="/images/Profile.png.JPG"
                                            alt="Theophilus Taiwo Ajibade"
                                            onError={() => setImageError(true)}
                                            className="w-full h-full object-cover object-center filter grayscale contrast-[1.08] hover:grayscale-0 transition-all duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex flex-col items-center justify-center bg-blueprint-grid p-6 text-center">
                                            <span className="font-mono text-2xl font-bold text-ink mb-1">T.A</span>
                                            <span className="font-mono text-xs text-dim">Theophilus Ajibade</span>
                                        </div>
                                    )}
                                </div>

                                {/* Drawing Title Block strip */}
                                <div className="mt-2.5 pt-2 border-t border-hairline font-mono text-xs space-y-1">
                                    <div className="flex justify-between items-center text-ink font-semibold">
                                        <span>THEOPHILUS T. AJIBADE</span>
                                    </div>
                                    <div className="flex justify-between items-center text-dim text-xs">
                                        <span>Frontend &amp; Full-Stack Developer</span>
                                    </div>
                                </div>
                            </div>
                        </CornerMarks>
                    </div>
                </div>
            </div>
        </section>
    );
};
