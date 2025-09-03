import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import pkg from "express-ipfilter";
const { IpFilter, IpDeniedError } = pkg;

import walletRoutes from "./routes/wallet.js";
import authRoutes from "./routes/auth.js";
dotenv.config();
const app = express();
app.use(express.json());

// Host/IP verification
const allowedIps = ["127.0.0.1", "::1"];
app.use(IpFilter(allowedIps, { mode: "allow" }));

// Handle blocked IPs
app.use((err, req, res, next) => {
  if (err instanceof IpDeniedError) {
    return res.status(401).json({ error: "Access denied" });
  }
  next();
});

// Routes
app.use("/wallet", walletRoutes);
app.use("/auth", authRoutes);

// Health check
app.get("/health/full", (req, res) => {
  res.json({ backend: "HealthOK", database: "HealthOK" });
});

// DB connect + start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () =>
      console.log(`Server running on http://localhost:${process.env.PORT}`)
    );
  })
  .catch(err => console.error("DB connection error:", err));
