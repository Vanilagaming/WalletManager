import express from "express";
import mongoose from "mongoose";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import walletRouter from "./routes/wallet.js";
import healthRouter from "./routes/health.js";

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/", healthRouter);
app.use("/wallet", walletRouter);

// Mongo connection
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/vanilacoin";
const PORT = process.env.PORT || 3000;

mongoose.connect(MONGODB_URI, { })
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => console.log(`🚀 API listening on http://0.0.0.0:${PORT}`));
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });
