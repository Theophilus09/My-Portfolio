// server/src/routes/contact.routes.ts
import { Router, Request, Response } from 'express';
import rateLimit from 'express-rate-limit';
import { validateContactInput } from '../middleware/validator.js';
import { sendContactEmail } from '../services/email.service.js';

const router = Router();

const contactRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Limit each IP to 5 contact submissions per 15-minute window
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many messages sent from this IP. Please try again later.',
    },
});

router.post('/', contactRateLimiter, validateContactInput, async (req: Request, res: Response) => {
    try {
        const { name, email, subject, message } = req.body;

        await sendContactEmail({ name, email, subject, message });

        res.status(200).json({
            success: true,
            message: 'Your message has been sent successfully.',
        });
    } catch (error) {
        console.error('Email dispatch error:', error instanceof Error ? error.message : error);
        res.status(500).json({
            success: false,
            message: 'Unable to send email right now. Please try again later or email directly.',
        });
    }
});

export default router;
