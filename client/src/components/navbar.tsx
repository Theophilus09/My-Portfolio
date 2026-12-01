// client/src/components/navbar.tsx
import { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, FileDown } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { resumeUrl } from '../data';

const NAV_ITEMS = [
    { label: '01. Projects', href: '#projects' },
    { label: '02. Experience', href: '#experience' },
    { label: '03. Skills', href: '#skills' },
    { label: '04. About', href: '#about' },
    { label: '05. Education', href: '#education' },
    { label: '06. Contact', href: '#contact' },
];

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const toggleButtonRef = useRef<HTMLButtonElement>(null);
    const drawerRef = useRef<HTMLDivElement>(null);

    // Track scroll to slightly compact header
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Handle Escape key to close drawer, and body scroll lock
    useEffect(() => {
        if (!isOpen) {
            document.body.style.overflow = '';
            return;
        }

        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsOpen(false);
                toggleButtonRef.current?.focus();
            }

            // Accessible focus trap within mobile drawer
            if (e.key === 'Tab' && drawerRef.current) {
                const focusableElements = drawerRef.current.querySelectorAll<HTMLElement>(
                    'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'
                );
                if (focusableElements.length === 0) return;

                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];

                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        e.preventDefault();
                        lastElement.focus();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        e.preventDefault();
                        firstElement.focus();
                    }
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    const closeDrawer = () => {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 bg-paper border-b border-hairline-strong ${
                scrolled ? 'h-14 shadow-sm' : 'h-16'
            }`}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4">
                {/* Brand Logo: Clean & Compact */}
                <a
                    href="#home"
                    className="flex flex-col text-ink hover:text-orange-700 dark:hover:text-orange-400 transition-colors group focus-visible:outline-2 focus-visible:outline-orange-700 dark:focus-visible:outline-orange-400 shrink-0"
                >
                    <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-orange-700 dark:bg-orange-500 rounded-none inline-block group-hover:scale-125 transition-transform" aria-hidden="true" />
                        <span className="font-display font-bold text-sm sm:text-base tracking-tight leading-none">
                            T. AJIBADE
                        </span>
                    </div>
                    <span className="font-mono text-xs text-muted pl-3.5 leading-none mt-0.5">
                        Developer
                    </span>
                </a>

                {/* Desktop Navigation Links (Visible only at 1100px+) */}
                <nav className="hidden nav:flex items-center gap-1 font-mono text-xs uppercase tracking-wider">
                    {NAV_ITEMS.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="px-2 py-1 text-muted hover:text-ink hover:bg-canvas rounded-sm transition-colors"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                {/* Right Desktop Controls (1100px+) */}
                <div className="hidden nav:flex items-center gap-2">
                    {/* Theme Toggle - Simple Icon Button */}
                    <ThemeToggle />

                    {/* Download CV */}
                    <a
                        href={resumeUrl}
                        download="Theophilus_Taiwo_Ajibade_CV.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Download CV (PDF)"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border border-hairline hover:border-hairline-strong bg-canvas/40 hover:bg-canvas text-ink text-xs font-mono transition-colors"
                        title="Download CV (PDF)"
                    >
                        <FileDown className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                        <span className="text-xs uppercase tracking-wider font-semibold">CV</span>
                    </a>

                    {/* Orange Let's Connect CTA */}
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm bg-orange-700 hover:bg-orange-800 dark:bg-orange-500 dark:hover:bg-orange-400 text-white dark:text-[#0E0E0C] font-mono text-xs uppercase tracking-wider font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-sm"
                    >
                        <span>Let's Connect</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                </div>

                {/* Mobile / Tablet Controls (Below 1100px) */}
                <div className="flex nav:hidden items-center gap-2">
                    {/* Theme Toggle Button */}
                    <ThemeToggle />

                    {/* Hamburger Drawer Toggle */}
                    <button
                        ref={toggleButtonRef}
                        onClick={() => setIsOpen(!isOpen)}
                        aria-expanded={isOpen}
                        aria-controls="mobile-navigation-drawer"
                        aria-label={isOpen ? 'Close navigation drawer' : 'Open navigation drawer'}
                        className="p-1.5 rounded-sm border border-hairline-strong text-ink hover:bg-canvas transition-colors focus-visible:outline-2 focus-visible:outline-orange-700 dark:focus-visible:outline-orange-400 cursor-pointer"
                    >
                        {isOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
                    </button>
                </div>
            </div>

            {/* Full-width Mobile Drawer below 1100px */}
            {isOpen && (
                <div
                    id="mobile-navigation-drawer"
                    ref={drawerRef}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Site Navigation"
                    className="nav:hidden fixed inset-x-0 top-[56px] sm:top-[64px] bottom-0 bg-paper border-b border-hairline-strong px-6 py-6 overflow-y-auto flex flex-col justify-between shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                    <div className="space-y-4">
                        <div className="flex items-center justify-between font-mono text-xs text-dim uppercase tracking-widest pb-2 border-b border-hairline">
                            <span>MENU</span>
                            <span className="text-orange-700 dark:text-orange-400">[ESC TO CLOSE]</span>
                        </div>

                        {/* Navigation Links */}
                        <nav className="flex flex-col gap-1 font-mono text-sm uppercase">
                            {NAV_ITEMS.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={closeDrawer}
                                    className="flex items-center justify-between py-2.5 px-3 rounded-sm text-ink hover:bg-canvas border-b border-hairline/60 transition-colors"
                                >
                                    <span>{item.label}</span>
                                    <span className="text-orange-700 dark:text-orange-400 text-xs" aria-hidden="true">↗</span>
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Drawer Bottom Actions */}
                    <div className="pt-6 border-t border-hairline-strong space-y-3 mt-6">
                        <a
                            href={resumeUrl}
                            download="Theophilus_Taiwo_Ajibade_CV.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={closeDrawer}
                            className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-sm border border-hairline-strong text-ink font-mono text-xs uppercase tracking-wider bg-canvas hover:bg-canvas-subtle transition-colors"
                        >
                            <FileDown className="w-4 h-4 text-orange-700 dark:text-orange-400" aria-hidden="true" />
                            <span>Download CV (PDF)</span>
                        </a>

                        <a
                            href="#contact"
                            onClick={closeDrawer}
                            className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-sm bg-orange-700 hover:bg-orange-800 dark:bg-orange-500 dark:hover:bg-orange-400 text-white dark:text-[#0E0E0C] font-mono text-xs uppercase tracking-wider font-semibold shadow-sm"
                        >
                            <span>Let's Connect</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};
