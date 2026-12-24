import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authenticate = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Token is required"
        });
    }

    const token = authHeader.slice(7);

    const secret = process.env.JWT_SECRET;

    if (!secret) {
        return res.status(500).json({
            message: "Server configuration error"
        });
    }

    try {
        const decoded = jwt.verify(token, secret, {
            algorithms: ["HS256"]
        });

        if (
            typeof decoded === "string" ||
            typeof decoded.userId !== "string"
        ) {
            return res.status(401).json({
                message: "Invalid token"
            });
        }

        res.locals.userId = decoded.userId;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};