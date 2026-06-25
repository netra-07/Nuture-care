import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  }),
);

app.use(express.json({ limit: "16kb" }));

app.use(express.urlencoded({ extended: true, limit: "16kb" }));

app.use(cookieParser());

// routes
// import userRouter from "./routes/user.router"
import heartbeat from "./routers/heartbeat.route.js";
import hospitalRouter from "./routers/hospital.router.js";
import adminRouter from "./routers/admin.router.js";
import parentRouter from "./routers/parent.router.js";

app.use("/api/v1", heartbeat);
app.use("/api/v1/hospital", hospitalRouter);
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/parent", parentRouter);

// app.use("/api/v1/beat",heartbeat)

export { app };
