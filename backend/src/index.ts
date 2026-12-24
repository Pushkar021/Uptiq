import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT) || 5000;

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Uptiq"
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        uptime: process.uptime(), //tells from how many seconds our server is running 
        timestamp: new Date()
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});