// client/src/components/ContactForm.tsx
import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface FormState {
    name: string;
    email: string;
    subject: string;
    message: string;
    honeypot: string; // Anti-bot trap checked on the server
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
                    data?.message || 'Something went wrong. Please try again later.'
                );
            }

            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
        } catch (err) {
            setStatus('error');
            setErrorMessage(
                err instanceof Error ? err.message : 'Unable to connect to server. Please try again.'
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
            {/* Honeypot field (hidden from humans, checked server-side) */}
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
                {/* Name Input */}
                <div>
                    <label
                        htmlFor="name"
                        className="block font-mono text-xs uppercase tracking-wider text-muted mb-1 font-semibold"
                    >
                        01. Your Name <span className="text-orange-700 dark:text-orange-400">*</span>
                    </label>
                    <input
                        id="name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Johnson"
                        className="w-full px-3.5 py-2.5 rounded-sm bg-paper border border-hairline-strong text-ink placeholder-dim text-sm font-sans focus:outline-none focus:border-orange-700 dark:focus:border-orange-500 focus:ring-1 focus:ring-orange-700 dark:focus:ring-orange-500 transition-colors"
                    />
                </div>

                {/* Email Input */}
                <div>
                    <label
                        htmlFor="email"
                        className="block font-mono text-xs uppercase tracking-wider text-muted mb-1 font-semibold"
                    >
                        02. Email Address <span className="text-orange-700 dark:text-orange-400">*</span>
                    </label>
                    <input
                        id="email"
                        type="email"
                        required
                        maxLength={254}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. alex@company.com"
                        className="w-full px-3.5 py-2.5 rounded-sm bg-paper border border-hairline-strong text-ink placeholder-dim text-sm font-sans focus:outline-none focus:border-orange-700 dark:focus:border-orange-500 focus:ring-1 focus:ring-orange-700 dark:focus:ring-orange-500 transition-colors"
                    />
                </div>
            </div>

            {/* Subject Input */}
            <div>
                <label
                    htmlFor="subject"
                    className="block font-mono text-xs uppercase tracking-wider text-muted mb-1 font-semibold"
                >
                    03. Subject Line <span className="text-orange-700 dark:text-orange-400">*</span>
                </label>
                <input
                    id="subject"
                    type="text"
                    required
                    minLength={3}
                    maxLength={150}
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Role inquiry or project question"
                    className="w-full px-3.5 py-2.5 rounded-sm bg-paper border border-hairline-strong text-ink placeholder-dim text-sm font-sans focus:outline-none focus:border-orange-700 dark:focus:border-orange-500 focus:ring-1 focus:ring-orange-700 dark:focus:ring-orange-500 transition-colors"
                />
            </div>

            {/* Message Textarea */}
            <div>
                <label
                    htmlFor="message"
                    className="block font-mono text-xs uppercase tracking-wider text-muted mb-1 font-semibold"
                >
                    04. Message <span className="text-orange-700 dark:text-orange-400">*</span>
                </label>
                <textarea
                    id="message"
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full px-3.5 py-2.5 rounded-sm bg-paper border border-hairline-strong text-ink placeholder-dim text-sm font-sans focus:outline-none focus:border-orange-700 dark:focus:border-orange-500 focus:ring-1 focus:ring-orange-700 dark:focus:ring-orange-500 transition-colors resize-none"
                />
            </div>

            {/* Cold-start notice after 5 seconds */}
            {status === 'loading' && isWakingUp && (
                <div
                    role="status"
                    aria-live="polite"
                    className="p-3.5 rounded-sm bg-canvas border border-hairline-strong text-muted text-xs font-mono"
                >
                    Server is waking up, this can take a minute.
                </div>
            )}

            {/* Success Feedback Alert */}
            {status === 'success' && (
                <div
                    role="alert"
                    className="p-3.5 rounded-sm bg-canvas border border-orange-700/50 dark:border-orange-500/50 flex items-start gap-3 text-ink text-xs font-mono"
                >
                    <CheckCircle2 className="w-4 h-4 text-orange-700 dark:text-orange-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                        <strong className="block text-ink font-semibold">Message sent</strong>
                        <span className="text-muted font-sans text-xs">
                            Thanks for reaching out. Your message has been sent and I will get back to you soon.
                        </span>
                    </div>
                </div>
            )}

            {/* Error Feedback Alert */}
            {status === 'error' && (
                <div
                    role="alert"
                    className="p-3.5 rounded-sm bg-canvas border border-red-600/60 flex items-start gap-3 text-ink text-xs font-mono"
                >
                    <AlertCircle className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                        <strong className="block text-red-700 dark:text-red-400 font-semibold">Could not send message</strong>
                        <span className="text-muted font-sans text-xs">{errorMessage}</span>
                    </div>
                </div>
            )}

            {/* Submit Button */}
            <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-orange-700 hover:bg-orange-800 dark:bg-orange-500 dark:hover:bg-orange-400 disabled:opacity-50 text-white dark:text-[#0E0E0C] font-mono text-xs uppercase tracking-wider font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer disabled:cursor-not-allowed shadow-sm"
            >
                {status === 'loading' ? (
                    <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                    </>
                ) : (
                    <>
                        <span>Send message</span>
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    </>
                )}
            </button>
        </form>
    );
};
