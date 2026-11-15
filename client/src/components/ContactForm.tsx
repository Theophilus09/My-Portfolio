// client/src/components/ContactForm.tsx
import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface FormState {
    name: string;
    email: string;
    subject: string;
    message: string;
    honeypot: string; // Anti-bot trap: hidden from humans, bots fill it out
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

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        // Bot detection check
        if (formData.honeypot) {
            setStatus('success'); // Silently drop spam without error
            return;
        }

        setStatus('loading');
        setErrorMessage('');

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
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Something went wrong. Please try again later.');
            }

            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
        } catch (err) {
            setStatus('error');
            setErrorMessage(
                err instanceof Error ? err.message : 'Unable to connect to server. Please try again.'
            );
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {/* Honeypot field (hidden offscreen and aria-hidden) */}
            <div className="hidden" aria-hidden="true">
                <label htmlFor="hp_field">Do not fill this out</label>
                <input
                    id="hp_field"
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
                        className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1 font-semibold"
                    >
                        01. Your Name <span className="text-orange-500">*</span>
                    </label>
                    <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Johnson"
                        className="w-full px-3.5 py-2.5 rounded-sm bg-paper border border-hairline-strong text-ink placeholder-dim text-sm font-sans focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                    />
                </div>

                {/* Email Input */}
                <div>
                    <label
                        htmlFor="email"
                        className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1 font-semibold"
                    >
                        02. Email Address <span className="text-orange-500">*</span>
                    </label>
                    <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. alex@company.com"
                        className="w-full px-3.5 py-2.5 rounded-sm bg-paper border border-hairline-strong text-ink placeholder-dim text-sm font-sans focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                    />
                </div>
            </div>

            {/* Subject Input */}
            <div>
                <label
                    htmlFor="subject"
                    className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1 font-semibold"
                >
                    03. Subject Line <span className="text-orange-500">*</span>
                </label>
                <input
                    id="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Frontend Engineering Opportunity / Contract"
                    className="w-full px-3.5 py-2.5 rounded-sm bg-paper border border-hairline-strong text-ink placeholder-dim text-sm font-sans focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                />
            </div>

            {/* Message Textarea */}
            <div>
                <label
                    htmlFor="message"
                    className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1 font-semibold"
                >
                    04. Message Scope <span className="text-orange-500">*</span>
                </label>
                <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Outline your project scope, timeline, stack, or role details..."
                    className="w-full px-3.5 py-2.5 rounded-sm bg-paper border border-hairline-strong text-ink placeholder-dim text-sm font-sans focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors resize-none"
                />
            </div>

            {/* Success Feedback Alert */}
            {status === 'success' && (
                <div
                    role="alert"
                    className="p-3.5 rounded-sm bg-canvas border border-orange-500/50 flex items-start gap-3 text-ink text-xs font-mono"
                >
                    <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                    <div>
                        <strong className="block text-ink font-semibold">TRANSMISSION DELIVERED //</strong>
                        <span className="text-muted font-sans text-xs">
                            Your message was dispatched via the Resend API pipeline. I will review your inquiry and respond within 24 hours.
                        </span>
                    </div>
                </div>
            )}

            {/* Error Feedback Alert */}
            {status === 'error' && (
                <div
                    role="alert"
                    className="p-3.5 rounded-sm bg-canvas border border-red-500/60 flex items-start gap-3 text-ink text-xs font-mono"
                >
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <div>
                        <strong className="block text-red-600 dark:text-red-400 font-semibold">TRANSMISSION FAILED //</strong>
                        <span className="text-muted font-sans text-xs">{errorMessage}</span>
                    </div>
                </div>
            )}

            {/* Submit Button */}
            <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer disabled:cursor-not-allowed shadow-sm"
            >
                {status === 'loading' ? (
                    <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>DISPATCHING VIA API...</span>
                    </>
                ) : (
                    <>
                        <span>TRANSMIT MESSAGE</span>
                        <Send className="w-3.5 h-3.5" />
                    </>
                )}
            </button>
        </form>
    );
};
