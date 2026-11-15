// client/src/components/ThemeToggle.tsx
import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle = () => {
    const [isDark, setIsDark] = useState<boolean>(() => {
        if (typeof window !== 'undefined') {
            return document.documentElement.classList.contains('dark');
        }
        return false;
    });

    useEffect(() => {
        const root = document.documentElement;
        if (isDark) {
            root.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            root.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDark]);

    const toggleTheme = () => {
        setIsDark((prev) => !prev);
    };

    return (
        <button
            onClick={toggleTheme}
            type="button"
            aria-label={isDark ? 'Switch to drafting paper light mode' : 'Switch to dark drawing board mode'}
            title={isDark ? 'Mode: Dark (Click for Light Drafting Paper)' : 'Mode: Light (Click for Dark Drawing Board)'}
            className="group relative inline-flex items-center gap-2 px-2.5 py-1.5 rounded-sm border border-hairline hover:border-hairline-strong bg-canvas/60 text-ink text-xs font-mono transition-colors focus-visible:outline-2 focus-visible:outline-orange-500 cursor-pointer"
        >
            <span className="flex items-center gap-1.5">
                {isDark ? (
                    <>
                        <Sun className="w-3.5 h-3.5 text-orange-400 group-hover:rotate-45 transition-transform" />
                        <span className="hidden sm:inline text-[11px] uppercase tracking-wider text-muted group-hover:text-ink">PAPER</span>
                    </>
                ) : (
                    <>
                        <Moon className="w-3.5 h-3.5 text-orange-600 group-hover:-rotate-12 transition-transform" />
                        <span className="hidden sm:inline text-[11px] uppercase tracking-wider text-muted group-hover:text-ink">BOARD</span>
                    </>
                )}
            </span>
            <span className="text-[10px] text-dim font-mono hidden md:inline">
                [{isDark ? 'DARK' : 'LIGHT'}]
            </span>
        </button>
    );
};
