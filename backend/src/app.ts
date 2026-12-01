import express from "express";
import cors from "cors";
import prisma from "./config/prisma";
import assignmentRoutes from "./routes/assignment.routes";
import dashboardRoutes from "./routes/dashboard.routes";

const app = express();

app.use(
    cors({
        origin: process.env.CLIENT_URL,
    })
);

app.use(express.json());

// Backend and Database Health Check
app.get("/api/health", async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;

        res.status(200).json({
            success: true,
            message: "AcademicEYE Backend and Database Connected!",
        });
    } catch (error) {
        console.error("Database connection error:", error);

        res.status(500).json({
            success: false,
            message: "Database connection failed",
        });
    }
});

app.use("/api/assignments", assignmentRoutes);
app.use("/api/dashboard", dashboardRoutes);
export default app;
