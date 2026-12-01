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
            aria-label={isDark ? 'Switch to light drafting paper mode' : 'Switch to dark drawing board mode'}
            title={isDark ? 'Light drafting paper' : 'Dark drawing board'}
            className="p-2 rounded-sm border border-hairline hover:border-hairline-strong bg-canvas/60 hover:bg-canvas text-ink transition-colors focus-visible:outline-2 focus-visible:outline-orange-700 dark:focus-visible:outline-orange-400 cursor-pointer"
        >
            {isDark ? (
                <Sun className="w-4 h-4 text-orange-400 hover:rotate-45 transition-transform" aria-hidden="true" />
            ) : (
                <Moon className="w-4 h-4 text-orange-700 hover:-rotate-12 transition-transform" aria-hidden="true" />
            )}
        </button>
    );
};
