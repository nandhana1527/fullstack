
import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import cors from "cors";
import cookieParser from"cookie-parser";
import aiRouter from "./route/aiRouter.js";
const app = express();

app.use(cors({
    origin:process.env.CLIENT_URL, "http://localhost:5173",credentials:true
}));

app.use(express.json());
// read cookies
app.use(cookieParser());

app.use(helmet());

// Student routes
app.use("/api/students", studentRouter);
app.use("/api/ai", aiRouter);

// Simple API route
app.get("/api/student", (req, res) => {
    res.json({
        message: "student api"
    });
});



// Test error route
app.get("/api/test", (req, res, next) => {
    next(new Error("demo error"));
});


// Global error handler
app.use(errorHandler);

export default app;
