import type { RequestHandler } from "express";

declare global {
    namespace Express {
        interface Request {
            ownerId: string;
        }
    }
}


const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const requireOwner: RequestHandler = (req, res, next) => {
    const id = req.get('X-Board-Id');

    if (!id || !UUID_PATTERN.test(id)) {
        res.status(400).json({ error: 'X-Board-Id saknas eller är ogiltigt' });
        return;
    }
    req.ownerId = id;
    next();
};