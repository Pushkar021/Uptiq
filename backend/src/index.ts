import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import prisma from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import monitorRoutes from "./routes/monitor.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/monitors", monitorRoutes);

const PORT = Number(process.env.PORT) || 5000;

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Uptiq"
    });
});

app.get("/health", (req, res) => {
    res.json({
        status: "UP",
        uptime: process.uptime(),
        timestamp: new Date()
    });
});

async function startServer() {
    try {
        await prisma.$connect();

        console.log("Database connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Database connection failed", error);
        process.exit(1);
    }
}

startServer();