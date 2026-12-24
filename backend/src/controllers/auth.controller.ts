import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import prisma from "../config/db.js";
import { signinSchema, signupSchema } from "../validators/auth.validator.js";
import { Prisma } from "../generated/prisma/client.js";
import jwt from "jsonwebtoken";


export const signup = async (req: Request, res: Response) => {
    try {
        const result = signupSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: result.error.issues[0]?.message
            });
        }

        const { name, email, password } = result.data;

        const passwordHash = await bcrypt.hash(password, 12);

        const user = await prisma.user.create({
            data: {
                name,
                email,
                passwordHash
            },
            select: {
                id: true,
                name: true,
                email: true,
                createdAt: true
            }
        });

        return res.status(201).json({
            message: "User registered successfully",
            user
        });

    } catch (error) {

         {if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === "P2002"
        )
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


export const signin = async (req: Request, res: Response) => {
    try {
        const result = signinSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: result.error.issues[0]?.message
            });
        }

        const { email, password } = result.data;

        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.passwordHash
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error("JWT_SECRET is missing");
        }

        const token = jwt.sign(
            { userId: user.id },
            secret,
            { expiresIn: "1h" }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};



//profile controller
export const getMe = async (req: Request, res: Response) => {
    try {
        const userId = res.locals.userId;

        const user = await prisma.user.findUnique({
            where: {
                id: userId
            },
            select: {
                id: true,
                name: true,
                email: true,
                createdAt: true
            }
        });

        if (!user) {
            return res.status(401).json({
                message: "User no longer exists"
            });
        }

        return res.status(200).json({
            user
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};