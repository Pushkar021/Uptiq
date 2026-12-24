import { z } from "zod";

export const createMonitorSchema = z.object({
    name: z.string().trim().min(2).max(100),

    url: z.string().trim().url().max(2048).refine(
        (value) => /^https?:\/\//i.test(value),
        "Only HTTP and HTTPS URLs are allowed"
    ),

    method: z.enum(["GET", "HEAD"]).optional(),

    interval: z.number().int().min(30).max(86400).optional(),

    timeout: z.number().int().min(1000).max(30000).optional(),

    expectedStatus: z.number().int().min(100).max(599).optional(),

    failureThreshold: z.number().int().min(1).max(10).optional()
}).strict();

export const updateMonitorSchema = createMonitorSchema
    .partial()
    .extend({
        isActive: z.boolean().optional()
    })
    .refine(
        (data) => Object.keys(data).length > 0,
        "Provide at least one field to update"
    );