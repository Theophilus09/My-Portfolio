// client/src/components/Header.tsx
import { resumeUrl } from '../data';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const Header = () => {
  return (
    <header id="top" className="w-full py-6 sm:py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-ink hover:text-lime transition-colors w-fit"
        >
          Theophilus Ajibade
        </a>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
          <nav aria-label="Primary navigation" className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink hover:text-lime transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={resumeUrl}
            download="Theophilus_Taiwo_Ajibade_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-fit rounded-btn bg-lime px-4 py-2.5 text-sm font-semibold text-bg hover:bg-lime-hover transition-colors"
          >
            Download CV
          </a>
        </div>
      </div>
    </header>
  );
};

