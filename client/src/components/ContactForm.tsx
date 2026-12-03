// client/src/components/ContactForm.tsx
import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

export const ContactForm = () => {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [isWakingUp, setIsWakingUp] = useState(false);
  const wakeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (wakeTimerRef.current !== null) {
        window.clearTimeout(wakeTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setStatus('loading');
    setErrorMessage('');
    setIsWakingUp(false);

    wakeTimerRef.current = window.setTimeout(() => {
      setIsWakingUp(true);
    }, 5000);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/contact';

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          honeypot: formData.honeypot,
        }),
      });

      const rawText = await response.text();
      let data: { message?: string } | null = null;
      if (rawText) {
        try {
          data = JSON.parse(rawText) as { message?: string };
        } catch {
          data = null;
        }
      }

      if (!response.ok) {
        throw new Error(
          data?.message || 'Something went wrong. Please try again later.',
        );
      }

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to connect to server. Please try again.',
      );
    } finally {
      if (wakeTimerRef.current !== null) {
        window.clearTimeout(wakeTimerRef.current);
        wakeTimerRef.current = null;
      }
      setIsWakingUp(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot field checked server-side */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="hp_field">Do not fill this out</label>
        <input
          id="hp_field"
          name="honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.honeypot}
          onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-medium text-muted mb-1.5"
          >
            Your name <span className="text-lime">*</span>
          </label>
          <input
            id="name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Alex Johnson"
            className="w-full px-3.5 py-2.5 rounded-btn bg-bg border border-border text-ink placeholder:text-muted/70 text-sm focus:border-lime focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-medium text-muted mb-1.5"
          >
            Email address <span className="text-lime">*</span>
          </label>
          <input
            id="email"
            type="email"
            required
            maxLength={254}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="alex@company.com"
            className="w-full px-3.5 py-2.5 rounded-btn bg-bg border border-border text-ink placeholder:text-muted/70 text-sm focus:border-lime focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block text-xs font-medium text-muted mb-1.5"
        >
          Subject <span className="text-lime">*</span>
        </label>
        <input
          id="subject"
          type="text"
          required
          minLength={3}
          maxLength={150}
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          placeholder="Role inquiry or project question"
          className="w-full px-3.5 py-2.5 rounded-btn bg-bg border border-border text-ink placeholder:text-muted/70 text-sm focus:border-lime focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-medium text-muted mb-1.5"
        >
          Message <span className="text-lime">*</span>
        </label>
        <textarea
          id="message"
          required
          minLength={10}
          maxLength={5000}
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Write your message here..."
          className="w-full px-3.5 py-2.5 rounded-btn bg-bg border border-border text-ink placeholder:text-muted/70 text-sm focus:border-lime focus:outline-none transition-colors resize-y"
        />
      </div>

      {status === 'loading' && isWakingUp && (
        <div
          role="status"
          aria-live="polite"
          className="p-3.5 rounded-btn bg-bg border border-border text-muted text-sm"
        >
          Server is waking up, this can take a minute.
        </div>
      )}

      {status === 'success' && (
        <div
          role="alert"
          className="p-3.5 rounded-btn bg-bg border border-lime/60 flex items-start gap-3 text-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-lime shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <strong className="block text-ink font-semibold">Message sent</strong>
            <span className="text-muted">
              Thanks for reaching out. Your message has been sent and I will get back to you soon.
            </span>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="p-3.5 rounded-btn bg-bg border border-red-400/60 flex items-start gap-3 text-sm"
        >
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <strong className="block text-red-300 font-semibold">Could not send message</strong>
            <span className="text-muted">{errorMessage}</span>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex items-center justify-center gap-2 rounded-btn bg-lime px-5 py-2.5 text-sm font-semibold text-bg hover:bg-lime-hover disabled:opacity-60 transition-colors cursor-pointer disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <span>Send message</span>
            <Send className="w-4 h-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
};
