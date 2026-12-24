import { z } from "zod";
export const signupSchema = z.object({
    name: z.string().trim().min(2).max(50),

    email: z.string().trim().toLowerCase().email(),

    password: z.string()
        .min(8)
        .refine(value => Buffer.byteLength(value) <= 72, {
            message: "Password must not exceed 72 bytes"
        })
});




export const signinSchema = z.object({
    email: z.string().trim().toLowerCase().email(),
    password: z.string().min(1)
});