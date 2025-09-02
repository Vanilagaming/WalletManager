import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

router.get("/health/full", async (_req, res) => {
  try {
    // Check backend is up and DB can be pinged
    const db = mongoose.connection;
    const dbState = db.readyState === 1 ? "HealthOK" : "Degraded";
    let ping = null;
    if (db.readyState === 1 && db.db?.admin) {
      ping = await db.db.admin().ping();
    }
    return res.json({
      backend: "HealthOK",
      database: dbState,
      ping
    });
  } catch (e) {
    return res.status(500).json({ backend: "Degraded", database: "Degraded", error: e.message });
  }
});

export default router;
