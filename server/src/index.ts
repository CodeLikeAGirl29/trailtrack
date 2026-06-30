import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import activitiesRoutes from "./routes/activities";
import statsRoutes from "./routes/stats";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
const PORT = process.env.PORT ?? 4000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173" }));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/activities", activitiesRoutes);
app.use("/api/stats", statsRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`TrailTrack API running on http://localhost:${PORT}`);
});
