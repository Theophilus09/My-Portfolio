// server/src/middleware/validator.ts
import { Request, Response, NextFunction } from 'express';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LIMITS = {
    name: { min: 2, max: 100 },
    email: { max: 254 },
    subject: { min: 3, max: 150 },
    message: { min: 10, max: 5000 },
} as const;

export const validateContactInput = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const { name, email, subject, message, honeypot } = body;

    // Server-side honeypot check: silently accept spam without dispatching email
    if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
        res.status(200).json({
            success: true,
            message: 'Your message has been sent successfully.',
        });
        return;
    }

    if (typeof name !== 'string' || name.trim().length < LIMITS.name.min) {
        res.status(400).json({
            success: false,
            message: `Please provide a valid name (at least ${LIMITS.name.min} characters).`,
        });
        return;
    }

    if (name.trim().length > LIMITS.name.max) {
        res.status(400).json({
            success: false,
            message: `Name must be at most ${LIMITS.name.max} characters.`,
        });
        return;
    }

    if (
        typeof email !== 'string' ||
        email.trim().length > LIMITS.email.max ||
        !EMAIL_REGEX.test(email.trim())
    ) {
        res.status(400).json({
            success: false,
            message: 'Please provide a valid email address.',
        });
        return;
    }

    if (typeof subject !== 'string' || subject.trim().length < LIMITS.subject.min) {
        res.status(400).json({
            success: false,
            message: `Please provide a valid subject (at least ${LIMITS.subject.min} characters).`,
        });
        return;
    }

    if (subject.trim().length > LIMITS.subject.max) {
        res.status(400).json({
            success: false,
            message: `Subject must be at most ${LIMITS.subject.max} characters.`,
        });
        return;
    }

    if (typeof message !== 'string' || message.trim().length < LIMITS.message.min) {
        res.status(400).json({
            success: false,
            message: `Message must be at least ${LIMITS.message.min} characters long.`,
        });
        return;
    }

    if (message.trim().length > LIMITS.message.max) {
        res.status(400).json({
            success: false,
            message: `Message must be at most ${LIMITS.message.max} characters.`,
        });
        return;
    }

    // Normalize fields before forwarding
    req.body.name = name.trim();
    req.body.email = email.trim().toLowerCase();
    req.body.subject = subject.trim();
    req.body.message = message.trim();

    next();
};
