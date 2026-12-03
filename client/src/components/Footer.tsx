// client/src/components/Footer.tsx
import { socials } from '../data';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-14 border-t border-border py-8 text-sm text-muted">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p>© 2026 Theophilus Taiwo Ajibade · Lagos, Nigeria</p>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-lime transition-colors"
          >
            GitHub
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-lime transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-lime transition-colors"
          >
            X
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="text-ink hover:text-lime font-medium transition-colors cursor-pointer"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};
