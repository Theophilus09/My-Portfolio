// client/src/components/Footer.tsx
import { ArrowUp, Mail } from 'lucide-react';
import {
    GithubIcon,
    LinkedinIcon,
    XIcon,
} from './Icons';
import { socials } from '../data';

export const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const footerSocials = [
        { name: 'GitHub', url: socials.github, icon: GithubIcon, external: true },
        { name: 'LinkedIn', url: socials.linkedin, icon: LinkedinIcon, external: true },
        { name: 'Email', url: socials.email, icon: Mail, external: false },
        { name: 'X', url: socials.twitter, icon: XIcon, external: true },
    ];

    const navLinks = [
        { label: '01. Projects', href: '#projects' },
        { label: '02. Experience', href: '#experience' },
        { label: '03. Skills', href: '#skills' },
        { label: '04. About', href: '#about' },
        { label: '05. Education', href: '#education' },
        { label: '06. Contact', href: '#contact' },
    ];

    return (
        <footer className="py-10 bg-canvas border-t border-hairline-strong text-ink font-mono">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
                {/* Compact Title Block Strip */}
                <div className="border border-hairline-strong rounded-sm bg-paper px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-orange-700 dark:bg-orange-500 rounded-none inline-block" aria-hidden="true" />
                        <span className="font-semibold text-ink">Theophilus Taiwo Ajibade</span>
                        <span className="text-dim hidden sm:inline">·</span>
                        <span className="text-muted hidden sm:inline">Frontend &amp; Full-Stack Developer</span>
                    </div>
                    <span className="text-dim">Lagos, Nigeria (UTC+1)</span>
                </div>

                {/* Navigation and Social Links Row */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted">
                    <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 uppercase">
                        {navLinks.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="hover:text-orange-700 dark:hover:text-orange-400 transition-colors"
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                            {footerSocials.map((item) => {
                                const IconComponent = item.icon;
                                return (
                                    <a
                                        key={item.name}
                                        href={item.url}
                                        target={item.external ? '_blank' : undefined}
                                        rel={item.external ? 'noopener noreferrer' : undefined}
                                        aria-label={item.name}
                                        title={item.name}
                                        className="p-2 rounded-sm border border-hairline hover:border-hairline-strong hover:text-orange-700 dark:hover:text-orange-400 bg-paper transition-colors"
                                    >
                                        <IconComponent className="w-4 h-4" />
                                    </a>
                                );
                            })}
                        </div>

                        <button
                            onClick={scrollToTop}
                            type="button"
                            aria-label="Scroll back to top"
                            title="Back to top"
                            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-sm border border-hairline hover:border-hairline-strong bg-paper text-ink text-xs hover:text-orange-700 dark:hover:text-orange-400 transition-colors cursor-pointer"
                        >
                            <span>TOP</span>
                            <ArrowUp className="w-3.5 h-3.5 text-orange-700 dark:text-orange-400" aria-hidden="true" />
                        </button>
                    </div>
                </div>

                {/* Colophon */}
                <div className="pt-4 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-dim">
                    <span>© 2026 Theophilus Taiwo Ajibade</span>
                    <span>Built with React, TypeScript &amp; Tailwind CSS</span>
                </div>
            </div>
        </footer>
    );
};
