import { Router } from "express";
import { v4 as uuidv4 } from "uuid";
import Wallet from "../models/wallet.js";

const router = Router();

// Helper to build response format required by the spec image
const formatWallet = (w) => ({
  WALLET_ID: w.walletId,
  WALLET_CREATION_DATE: w.createdAt,
  WALLET_BALANCE: w.balance,
  WALLET_STATE: w.state
});

// POST /wallet/getWallet  { walletID }
router.post("/getWallet", async (req, res) => {
  try {
    const { walletID } = req.body || {};
    if (!walletID) return res.status(400).json({ error: "walletID is required" });
    const wallet = await Wallet.findOne({ walletId: walletID }).lean();
    if (!wallet) return res.status(404).json({ error: "Wallet not found" });
    return res.json(formatWallet(wallet));
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

// POST /wallet/createWallet { owner_name, USERID, Creation_Date? }
router.post("/createWallet", async (req, res) => {
  try {
    const { owner_name, USERID, Creation_Date } = req.body || {};
    if (!owner_name || !USERID) {
      return res.status(400).json({ error: "owner_name and USERID are required" });
    }
    const walletId = "VNL-" + uuidv4().replace(/-/g, "").slice(0, 16);
    const wallet = await Wallet.create({
      walletId,
      ownerName: owner_name,
      userId: USERID,
      createdAt: Creation_Date ? new Date(Creation_Date) : undefined
    });
    return res.status(201).json({ Wallet_ID: wallet.walletId });
  } catch (e) {
    if (e.code === 11000) {
      return res.status(409).json({ error: "Duplicate walletId" });
    }
    return res.status(500).json({ error: e.message });
  }
});

// POST /wallet/UpdateWallet { WALLET_ID, NEW_BALANCE }
router.post("/UpdateWallet", async (req, res) => {
  try {
    const { WALLET_ID, NEW_BALANCE } = req.body || {};
    if (!WALLET_ID || typeof NEW_BALANCE !== "number") {
      return res.status(400).json({ error: "WALLET_ID and numeric NEW_BALANCE are required" });
    }
    const wallet = await Wallet.findOne({ walletId: WALLET_ID });
    if (!wallet) return res.status(404).json({ error: "Wallet not found" });
    const oldBalance = wallet.balance;
    wallet.balance = NEW_BALANCE;
    await wallet.save();
    const drift = Number((NEW_BALANCE - oldBalance).toFixed(8));
    return res.json({
      IS_UPDATED: true,
      OLD_BALANCE: oldBalance,
      NEW_BALANCE,
      DRIFT_BALANCE: drift
    });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

// POST /wallet/DeleteWallet { WALLET_ID }
router.post("/DeleteWallet", async (req, res) => {
  try {
    const { WALLET_ID } = req.body || {};
    if (!WALLET_ID) return res.status(400).json({ error: "WALLET_ID is required" });
    const result = await Wallet.deleteOne({ walletId: WALLET_ID });
    return res.json({ IS_DELETED: result.deletedCount === 1 });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

export default router;
