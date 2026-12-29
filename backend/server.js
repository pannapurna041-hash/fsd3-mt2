import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import itemRoutes from "./routes/item.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";

dotenv.config();

const app = express();

const allowedOrigin = (
  process.env.CLIENT_URL || "http://localhost:5173"
).replace(/\/$/, "");

app.use(
  cors({
    origin: allowedOrigin,
  })
);
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Campus Lost and Found API is running" });
});

app.use("/api/items", itemRoutes);
app.use("/api/dashboard", dashboardRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
