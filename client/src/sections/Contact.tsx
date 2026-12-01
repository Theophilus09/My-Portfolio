// client/src/sections/Contact.tsx
import { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../components/ContactForm';
import { SpecRow } from '../components/SpecRow';
import { CornerMarks } from '../components/CornerMarks';
import { Copy, Check, ArrowUpRight } from 'lucide-react';
import {
    GithubIcon,
    LinkedinIcon,
    XIcon,
    WhatsappIcon,
    TelegramIcon,
    InstagramIcon,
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
        { name: 'GitHub', url: socials.github, icon: GithubIcon, handle: 'Theophilus09' },
        { name: 'LinkedIn', url: socials.linkedin, icon: LinkedinIcon, handle: 'theophilus-ajibade-022040348' },
        { name: 'X / Twitter', url: socials.twitter, icon: XIcon, handle: '@TheoAjibade44' },
        { name: 'WhatsApp', url: socials.whatsapp, icon: WhatsappIcon, handle: '+2348120271910' },
        { name: 'Telegram', url: socials.telegram, icon: TelegramIcon, handle: '+2348120271910' },
        { name: 'Instagram', url: socials.instagram, icon: InstagramIcon, handle: '@ajibade_theophilus' },
    ];

    return (
        <section id="contact" className="scroll-mt-20 py-20 md:py-24 border-b border-hairline relative">
            <SectionHeading
                sheetNumber="SHEET 06 / CONTACT"
                title="Direct Inquiries & Collaboration"
                subtitle="Whether you are hiring for an engineering role, building a design system, or discussing a contract—my inbox is open."
                annotation="COMMUNICATION // PROTOCOL-TCP"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Column 1: Big Copyable Email, Spec Rows & Channels (Col 5) */}
                <div className="lg:col-span-5 space-y-6">
                    <CornerMarks>
                        <div className="border border-hairline-strong rounded-sm bg-canvas p-6 sm:p-7 shadow-elevation dark:shadow-elevation-dark space-y-5">
                            {/* Header Rule */}
                            <div className="flex items-center justify-between pb-2 border-b border-hairline font-mono text-[10px] text-dim uppercase">
                                <span className="flex items-center gap-1.5 text-ink font-semibold">
                                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-none inline-block" />
                                    PRIMARY DISPATCH CHANNEL
                                </span>
                                <span>STATUS: ACTIVE</span>
                            </div>

                            {/* Big Copyable Email Box */}
                            <div>
                                <span className="font-mono text-[10px] uppercase text-dim tracking-widest block mb-1">
                                    DIRECT EMAIL ADDRESS //
                                </span>
                                <button
                                    onClick={handleCopyEmail}
                                    type="button"
                                    className="w-full text-left p-3.5 bg-paper border border-hairline hover:border-hairline-strong rounded-sm transition-all group flex items-center justify-between gap-2 cursor-pointer"
                                    title="Click to copy email address"
                                >
                                    <span className="font-mono text-xs sm:text-sm font-semibold text-ink group-hover:text-orange-500 transition-colors truncate">
                                        {email}
                                    </span>
                                    <span className="p-1.5 rounded-sm bg-canvas border border-hairline text-muted group-hover:text-ink shrink-0 transition-colors">
                                        {copied ? (
                                            <Check className="w-3.5 h-3.5 text-orange-500" />
                                        ) : (
                                            <Copy className="w-3.5 h-3.5" />
                                        )}
                                    </span>
                                </button>
                                {copied && (
                                    <p className="font-mono text-[10px] text-orange-600 dark:text-orange-400 mt-1.5 flex items-center gap-1 font-semibold animate-in fade-in duration-150">
                                        <span>✓</span> COPIED TO CLIPBOARD // READY TO PASTE
                                    </p>
                                )}
                            </div>

                            {/* Small Spec-Sheet Rows */}
                            <div className="pt-2">
                                <SpecRow label="LOCATION" value="Lagos, Nigeria (UTC+1)" />
                                <SpecRow label="AVAILABILITY" value="Immediate / Full-Time & Remote" />
                                <SpecRow label="TIMEZONE FLEX" value="US / EU / Global Overlap" />
                                <SpecRow label="RESPONSE TIME" value="Within 24 Hours" />
                            </div>

                            {/* Channels Section */}
                            <div className="pt-4 border-t border-hairline space-y-2">
                                <span className="font-mono text-[10px] uppercase text-dim tracking-widest block">
                                    DIRECT MESSAGING & REPOSITORIES //
                                </span>
                                <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                                    {contactSocials.map((item) => {
                                        const IconComponent = item.icon;
                                        return (
                                            <a
                                                key={item.name}
                                                href={item.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between p-2 bg-paper border border-hairline hover:border-hairline-strong rounded-sm text-muted hover:text-ink transition-colors group"
                                            >
                                                <span className="flex items-center gap-1.5 text-[11px] truncate">
                                                    <IconComponent className="w-3 h-3 text-orange-500 shrink-0" />
                                                    <span className="truncate">{item.name}</span>
                                                </span>
                                                <ArrowUpRight className="w-2.5 h-2.5 text-dim group-hover:text-ink shrink-0" />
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
                            <div className="flex items-center justify-between pb-3 mb-2 border-b border-hairline font-mono text-[10px] text-dim uppercase">
                                <span className="font-semibold text-ink">
                                    DISPATCH FORM // RESEND ENDPOINT
                                </span>
                                <span>SSL ENCRYPTED</span>
                            </div>

                            <p className="font-sans text-xs text-muted">
                                Fill in the engineering specification below. All transmissions route directly to my inbox via an Express/Resend microservice.
                            </p>

                            <ContactForm />
                        </div>
                    </CornerMarks>
                </div>
            </div>
        </section>
    );
};
