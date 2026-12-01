// client/src/sections/Contact.tsx
import { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../components/ContactForm';
import { SpecRow } from '../components/SpecRow';
import { CornerMarks } from '../components/CornerMarks';
import { Copy, Check, ArrowUpRight, Mail } from 'lucide-react';
import {
    GithubIcon,
    LinkedinIcon,
    XIcon,
} from '../components/Icons';
import { socials } from '../data';

export const Contact = () => {
    const [copied, setCopied] = useState(false);
    const email = 'ajibadetheophilus217@gmail.com';

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    const contactSocials = [
        { name: 'GitHub', url: socials.github, icon: GithubIcon, handle: 'Theophilus09', external: true },
        { name: 'LinkedIn', url: socials.linkedin, icon: LinkedinIcon, handle: 'theophilus-ajibade-022040348', external: true },
        { name: 'Email', url: socials.email, icon: Mail, handle: email, external: false },
        { name: 'X', url: socials.twitter, icon: XIcon, handle: '@TheoAjibade44', external: true },
    ];

    return (
        <section id="contact" className="scroll-mt-20 py-20 md:py-24 border-b border-hairline relative">
            <SectionHeading
                sheetNumber="SHEET 06 / CONTACT"
                title="Contact"
                subtitle="Available for full-time roles, remote or Lagos (hybrid/on-site). Reach out by email or use the form below."
                annotation="GET IN TOUCH"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Column 1: Big Copyable Email, Spec Rows & Channels (Col 5) */}
                <div className="lg:col-span-5 space-y-6">
                    <CornerMarks>
                        <div className="border border-hairline-strong rounded-sm bg-canvas p-6 sm:p-7 shadow-elevation dark:shadow-elevation-dark space-y-5">
                            {/* Header Rule */}
                            <div className="flex items-center justify-between pb-2 border-b border-hairline font-mono text-xs text-dim uppercase">
                                <span className="flex items-center gap-1.5 text-ink font-semibold">
                                    <span className="w-1.5 h-1.5 bg-orange-700 dark:bg-orange-500 rounded-none inline-block" aria-hidden="true" />
                                    DIRECT CONTACT
                                </span>
                            </div>

                            {/* Big Copyable Email Box */}
                            <div>
                                <span className="font-mono text-xs uppercase text-dim tracking-wider block mb-1">
                                    Email
                                </span>
                                <button
                                    onClick={handleCopyEmail}
                                    type="button"
                                    aria-label={copied ? 'Email copied to clipboard' : 'Copy email address to clipboard'}
                                    className="w-full text-left p-3.5 bg-paper border border-hairline hover:border-hairline-strong rounded-sm transition-all group flex items-center justify-between gap-2 cursor-pointer"
                                    title="Click to copy email address"
                                >
                                    <span className="font-mono text-xs sm:text-sm font-semibold text-ink group-hover:text-orange-700 dark:group-hover:text-orange-400 transition-colors truncate">
                                        {email}
                                    </span>
                                    <span className="p-1.5 rounded-sm bg-canvas border border-hairline text-muted group-hover:text-ink shrink-0 transition-colors">
                                        {copied ? (
                                            <Check className="w-3.5 h-3.5 text-orange-700 dark:text-orange-400" aria-hidden="true" />
                                        ) : (
                                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                        )}
                                    </span>
                                </button>
                                {copied && (
                                    <p className="font-mono text-xs text-orange-700 dark:text-orange-400 mt-1.5 flex items-center gap-1 font-semibold animate-in fade-in duration-150">
                                        <span>✓</span> Copied to clipboard
                                    </p>
                                )}
                            </div>

                            {/* Small Spec-Sheet Rows */}
                            <div className="pt-2">
                                <SpecRow label="Location" value="Lagos, Nigeria (UTC+1)" />
                                <SpecRow label="Availability" value="Full-time, remote or Lagos (hybrid/on-site)" />
                            </div>

                            {/* Channels Section */}
                            <div className="pt-4 border-t border-hairline space-y-2">
                                <span className="font-mono text-xs uppercase text-dim tracking-wider block">
                                    Links
                                </span>
                                <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                                    {contactSocials.map((item) => {
                                        const IconComponent = item.icon;
                                        return (
                                            <a
                                                key={item.name}
                                                href={item.url}
                                                target={item.external ? '_blank' : undefined}
                                                rel={item.external ? 'noopener noreferrer' : undefined}
                                                aria-label={`${item.name}: ${item.handle}`}
                                                title={`${item.name}: ${item.handle}`}
                                                className="flex items-center justify-between p-2.5 bg-paper border border-hairline hover:border-hairline-strong rounded-sm text-muted hover:text-ink transition-colors group"
                                            >
                                                <span className="flex items-center gap-1.5 text-xs truncate">
                                                    <IconComponent className="w-3.5 h-3.5 text-orange-700 dark:text-orange-400 shrink-0" aria-hidden="true" />
                                                    <span className="truncate">{item.name}</span>
                                                </span>
                                                <ArrowUpRight className="w-3 h-3 text-dim group-hover:text-ink shrink-0" aria-hidden="true" />
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </CornerMarks>
                </div>

                {/* Column 2: Restyled Contact Form (Col 7) */}
                <div className="lg:col-span-7">
                    <CornerMarks>
                        <div className="border border-hairline-strong rounded-sm bg-canvas p-6 sm:p-8 shadow-elevation dark:shadow-elevation-dark space-y-4">
                            {/* Form Header */}
                            <div className="flex items-center justify-between pb-3 mb-2 border-b border-hairline font-mono text-xs text-dim uppercase">
                                <span className="font-semibold text-ink">
                                    Send me a message
                                </span>
                            </div>

                            <p className="font-sans text-sm text-muted">
                                Fill out the form below and your message will go straight to my inbox.
                            </p>

                            <ContactForm />
                        </div>
                    </CornerMarks>
                </div>
            </div>
        </section>
    );
};
