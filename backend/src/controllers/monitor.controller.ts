import type { Request, Response } from "express";

import prisma from "../config/db.js";

import {
    createMonitorSchema,
    updateMonitorSchema
} from "../validators/monitor.validator.js";



export const createMonitor = async (
    req: Request,
    res: Response
) => {
    try {
        const result = createMonitorSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: result.error.issues[0]?.message
            });
        }

        const userId = res.locals.userId;

        const monitor = await prisma.monitor.create({
            data: {
                ...result.data,
                userId
            }
        });

        return res.status(201).json({
            message: "Monitor created successfully",
            monitor
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to create monitor"
        });
    }
};


export const getMonitors = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = res.locals.userId;

        const monitors = await prisma.monitor.findMany({
            where: {
                userId
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            total: monitors.length,
            monitors
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch monitors"
        });
    }
};




export const getMonitorById = async (
    req: Request,
    res: Response
) => {
    try {
        const id = String(req.params.id);
        const userId = res.locals.userId;

        const monitor = await prisma.monitor.findFirst({
            where: {
                id,
                userId
            }
        });

        if (!monitor) {
            return res.status(404).json({
                message: "Monitor not found"
            });
        }

        return res.status(200).json({
            monitor
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch monitor"
        });
    }
};


export const updateMonitor = async (
    req: Request,
    res: Response
) => {
    try {
        const id = String(req.params.id);
        const userId = res.locals.userId;

        const result = updateMonitorSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: result.error.issues[0]?.message
            });
        }

        const updated = await prisma.monitor.updateMany({
            where: {
                id,
                userId
            },
            data: result.data
        });

        if (updated.count === 0) {
            return res.status(404).json({
                message: "Monitor not found"
            });
        }

        return res.status(200).json({
            message: "Monitor updated successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to update monitor"
        });
    }
};



export const deleteMonitor = async (
    req: Request,
    res: Response
) => {
    try {
        const id = String(req.params.id);
        const userId = res.locals.userId;

        const deleted = await prisma.monitor.deleteMany({
            where: {
                id,
                userId
            }
        });

        if (deleted.count === 0) {
            return res.status(404).json({
                message: "Monitor not found"
            });
        }

        return res.status(200).json({
            message: "Monitor deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to delete monitor"
        });
    }
};