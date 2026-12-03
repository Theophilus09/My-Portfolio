// client/src/components/ContactCard.tsx
import { socials } from '../data';
import { ContactForm } from './ContactForm';

export const ContactCard = () => {
  const emailAddress = socials.email.replace(/^mailto:/, '');

  return (
    <div className="space-y-5">
      {/* Lime CTA Card matching bento reference */}
      <div className="rounded-card bg-lime text-bg p-7 sm:p-9 flex flex-col bento:flex-row bento:items-center bento:justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-bg">
            Let&apos;s build something.
          </h2>
          <p className="text-sm sm:text-base font-medium text-bg">
            {emailAddress}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={socials.email}
            className="inline-flex items-center justify-center rounded-btn bg-bg px-5 py-2.5 text-sm font-semibold text-ink hover:bg-card transition-colors"
          >
            Email me
          </a>

          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile: theophilus-ajibade-022040348"
            className="inline-flex items-center justify-center rounded-btn border border-bg px-4 py-2.5 text-sm font-semibold text-bg hover:bg-bg hover:text-ink transition-colors"
          >
            LinkedIn
          </a>

          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile: Theophilus09"
            className="inline-flex items-center justify-center rounded-btn border border-bg px-4 py-2.5 text-sm font-semibold text-bg hover:bg-bg hover:text-ink transition-colors"
          >
            GitHub
          </a>

          <a
            href={socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X profile: @TheoAjibade44"
            className="inline-flex items-center justify-center rounded-btn border border-bg px-4 py-2.5 text-sm font-semibold text-bg hover:bg-bg hover:text-ink transition-colors"
          >
            X
          </a>
        </div>
      </div>

      {/* Working Contact Form Card below ContactCard */}
      <div className="rounded-card bg-card border border-border p-6 sm:p-8 space-y-4">
        <div className="space-y-1">
          <h3 className="font-display text-xl font-bold text-ink">
            Send me a message
          </h3>
          <p className="text-sm text-muted">
            Prefer a form? Send a note directly to my inbox.
          </p>
        </div>

        <ContactForm />
      </div>
    </div>
  );
};

