import { rateLimit } from "express-rate-limit";

const limiter = ({ windowMs, limit, skipSuccessfulRequests = false }) =>
    rateLimit({
        windowMs,
        limit,
        skipSuccessfulRequests,
        standardHeaders: "draft-7",
        legacyHeaders: false,
        message: { message: "Too many attempts. Please try again later." },
    });

// Only failed logins count, so people sharing one network are not locked out by each other's successful logins.
export const loginLimiter = limiter({ windowMs: 15 * 60 * 1000, limit: 10, skipSuccessfulRequests: true });

export const registrationLimiter = limiter({ windowMs: 60 * 60 * 1000, limit: 10 });
