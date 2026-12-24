import { Router } from "express";

import {
    createMonitor,
    getMonitors,
    getMonitorById,
    updateMonitor,
    deleteMonitor
} from "../controllers/monitor.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";

const router = Router();

router.use(authenticate);

router.post("/", createMonitor);

router.get("/", getMonitors);

router.get("/:id", getMonitorById);

router.patch("/:id", updateMonitor);

router.delete("/:id", deleteMonitor);

export default router;