// client/src/components/Footer.tsx
import { ArrowUp } from 'lucide-react';
import {
    GithubIcon,
    LinkedinIcon,
    XIcon,
    WhatsappIcon,
    TelegramIcon,
    InstagramIcon,
} from './Icons';
import { socials } from '../data';

export const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const footerSocials = [
        { name: 'GitHub', url: socials.github, icon: GithubIcon },
        { name: 'LinkedIn', url: socials.linkedin, icon: LinkedinIcon },
        { name: 'X', url: socials.twitter, icon: XIcon },
        { name: 'WhatsApp', url: socials.whatsapp, icon: WhatsappIcon },
        { name: 'Telegram', url: socials.telegram, icon: TelegramIcon },
        { name: 'Instagram', url: socials.instagram, icon: InstagramIcon },
    ];

    const navLinks = [
        { label: '01. About', href: '#about' },
        { label: '02. Stack', href: '#skills' },
        { label: '03. Projects', href: '#projects' },
        { label: '04. Experience', href: '#experience' },
        { label: '05. Education', href: '#education' },
        { label: '06. Contact', href: '#contact' },
    ];

    return (
        <footer className="pt-16 pb-12 bg-canvas border-t border-hairline-strong text-ink font-mono">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
                {/* Engineering Title Block Card */}
                <div className="border border-hairline-strong rounded-sm bg-paper overflow-hidden shadow-elevation dark:shadow-elevation-dark">
                    {/* Header Strip */}
                    <div className="flex items-center justify-between px-4 py-2 bg-canvas-subtle border-b border-hairline-strong text-[10px] text-muted uppercase tracking-wider select-none">
                        <span className="flex items-center gap-1.5 font-semibold text-ink">
                            <span className="w-1.5 h-1.5 bg-orange-500 rounded-none inline-block" />
                            ENGINEERING DRAWING TITLE BLOCK // FINAL RELEASE
                        </span>
                        <span>DOC NO: TA-DWG-2026-FE</span>
                    </div>

                    {/* Metadata Grid Cells */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 divide-x divide-y sm:divide-y-0 divide-hairline text-xs">
                        <div className="p-3.5 space-y-1">
                            <span className="text-[9px] text-dim uppercase tracking-wider block">ENGINEER</span>
                            <span className="font-semibold text-ink text-[11px] block truncate">
                                T. T. AJIBADE
                            </span>
                        </div>

                        <div className="p-3.5 space-y-1">
                            <span className="text-[9px] text-dim uppercase tracking-wider block">DISCIPLINE</span>
                            <span className="font-semibold text-ink text-[11px] block truncate">
                                FRONTEND ENG
                            </span>
                        </div>

                        <div className="p-3.5 space-y-1">
                            <span className="text-[9px] text-dim uppercase tracking-wider block">LOCATION</span>
                            <span className="font-semibold text-ink text-[11px] block truncate">
                                LAGOS (UTC+1)
                            </span>
                        </div>

                        <div className="p-3.5 space-y-1">
                            <span className="text-[9px] text-dim uppercase tracking-wider block">REVISION</span>
                            <span className="font-semibold text-orange-600 dark:text-orange-400 text-[11px] block truncate">
                                REV. 2026.11
                            </span>
                        </div>

                        <div className="p-3.5 space-y-1">
                            <span className="text-[9px] text-dim uppercase tracking-wider block">SCALE</span>
                            <span className="font-semibold text-ink text-[11px] block truncate">
                                1:1 // RESPONSIVE
                            </span>
                        </div>

                        <div className="p-3.5 space-y-1">
                            <span className="text-[9px] text-dim uppercase tracking-wider block">SHEET NO</span>
                            <span className="font-semibold text-ink text-[11px] block truncate">
                                01 OF 01
                            </span>
                        </div>
                    </div>
                </div>

                {/* Navigation and Social Links Row */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-2 font-mono text-xs text-muted">
                    {/* Sheet Directory Links */}
                    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 uppercase text-[11px]">
                        {navLinks.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="hover:text-orange-500 transition-colors"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                    {/* Socials & Back to Top */}
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                            {footerSocials.map((item) => {
                                const IconComponent = item.icon;
                                return (
                                    <a
                                        key={item.name}
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={item.name}
                                        title={item.name}
                                        className="p-1.5 rounded-sm border border-hairline hover:border-hairline-strong hover:text-orange-500 bg-paper transition-colors"
                                    >
                                        <IconComponent className="w-3.5 h-3.5" />
                                    </a>
                                );
                            })}
                        </div>

                        {/* Back to top button */}
                        <button
                            onClick={scrollToTop}
                            type="button"
                            aria-label="Scroll to top of drafting document"
                            title="Scroll to top"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm border border-hairline hover:border-hairline-strong bg-paper text-ink text-[11px] hover:text-orange-500 transition-colors cursor-pointer"
                        >
                            <span>TOP</span>
                            <ArrowUp className="w-3 h-3 text-orange-500" />
                        </button>
                    </div>
                </div>

                {/* Final Colophon Rule */}
                <div className="pt-6 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-dim select-none">
                    <span>© 2026 THEOPHILUS TAIWO AJIBADE. ALL TECHNICAL SPECIFICATIONS RESERVED.</span>
                    <span className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-none inline-block" />
                        BUILT WITH REACT & TYPESCRIPT — DEPLOYED ON VERCEL
                    </span>
                </div>
            </div>
        </footer>
    );
};
