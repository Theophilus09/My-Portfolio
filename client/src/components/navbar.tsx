// client/src/components/navbar.tsx
import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, FileDown } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { resumeUrl } from '../data';

const NAV_ITEMS = [
    { label: '01. About', href: '#about' },
    { label: '02. Stack', href: '#skills' },
    { label: '03. Projects', href: '#projects' },
    { label: '04. Experience', href: '#experience' },
    { label: '05. Education', href: '#education' },
    { label: '06. Contact', href: '#contact' },
];

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 bg-paper/95 backdrop-blur-sm border-b ${
                scrolled
                    ? 'h-14 border-hairline-strong shadow-sm'
                    : 'h-16 border-hairline'
            }`}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4">
                {/* Brand Logo / Technical Identifier */}
                <a
                    href="#home"
                    className="flex items-center gap-2 text-ink hover:text-orange-500 transition-colors group focus-visible:outline-2 focus-visible:outline-orange-500"
                >
                    <span className="w-2 h-2 bg-orange-500 rounded-none inline-block group-hover:scale-125 transition-transform" />
                    <span className="font-display font-bold text-sm tracking-tight sm:text-base">
                        T. AJIBADE
                    </span>
                    <span className="font-mono text-[10px] text-muted tracking-widest hidden sm:inline border-l border-hairline pl-2 uppercase">
                        FE // ENG
                    </span>
                </a>

                {/* Desktop Navigation Links */}
                <nav className="hidden lg:flex items-center gap-1 font-mono text-xs uppercase tracking-wider">
                    {NAV_ITEMS.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="px-2.5 py-1 text-muted hover:text-ink hover:bg-canvas rounded-sm transition-colors"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                {/* Action Controls: Theme Toggle, CV, Let's Connect */}
                <div className="hidden sm:flex items-center gap-2.5">
                    {/* Theme Toggle Button */}
                    <ThemeToggle />

                    {/* Download CV */}
                    <a
                        href={resumeUrl}
                        download="Theophilus_Taiwo_Ajibade_CV.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border border-hairline hover:border-hairline-strong bg-canvas/40 hover:bg-canvas text-ink text-xs font-mono transition-colors"
                        title="Download CV (PDF)"
                    >
                        <FileDown className="w-3.5 h-3.5 text-muted" />
                        <span className="text-[11px] uppercase tracking-wider font-semibold">CV</span>
                    </a>

                    {/* Primary Safety Orange CTA */}
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-orange-500 hover:bg-orange-600 text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-sm"
                    >
                        <span>Let's Connect</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                </div>

                {/* Mobile Controls & Hamburger */}
                <div className="flex sm:hidden items-center gap-2">
                    <ThemeToggle />
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        className="p-1.5 rounded-sm border border-hairline text-ink hover:bg-canvas transition-colors"
                    >
                        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Drawer */}
            {isOpen && (
                <div className="lg:hidden bg-paper/98 backdrop-blur-md border-b border-hairline-strong px-6 py-6 space-y-4 shadow-lg animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="font-mono text-[10px] text-dim uppercase tracking-widest pb-2 border-b border-hairline">
                        SHEET INDEX // DIRECTORY
                    </div>

                    <nav className="flex flex-col gap-2 font-mono text-sm uppercase">
                        {NAV_ITEMS.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="flex items-center justify-between py-1.5 text-muted hover:text-ink hover:translate-x-1 transition-transform border-b border-hairline/50"
                            >
                                <span>{item.label}</span>
                                <span className="text-dim text-[11px]">↗</span>
                            </a>
                        ))}
                    </nav>

                    <div className="pt-2 flex flex-col gap-2.5">
                        <a
                            href={resumeUrl}
                            download="Theophilus_Taiwo_Ajibade_CV.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center justify-center gap-2 py-2 rounded-sm border border-hairline-strong text-ink font-mono text-xs uppercase tracking-wider hover:bg-canvas transition-colors"
                        >
                            <FileDown className="w-4 h-4 text-orange-500" />
                            <span>Download CV (PDF)</span>
                        </a>

                        <a
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-sm bg-orange-500 hover:bg-orange-600 text-white font-mono text-xs uppercase tracking-wider font-semibold shadow-sm"
                        >
                            <span>Let's Connect</span>
                            <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};
