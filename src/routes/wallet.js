import { Router } from "express";
import Wallet from "../models/wallet.js";
import { authenticate } from "../utils/authMiddleware.js";

const router = Router();
router.use(authenticate);

// Create Wallet
// Create Wallet
router.post("/createWallet", async (req, res) => {
  try {
    const { owner_name, USERID, creationDate } = req.body;

    // Check if wallet already exists for this USERID
    const existingWallet = await Wallet.findOne({ USERID });
    if (existingWallet) {
      return res.json({
        message: "Wallet already exists",
        WALLET_ID: existingWallet._id,
        WALLET_CREATION_DATE: existingWallet.wallet_creation_date,
        WALLET_BALANCE: existingWallet.wallet_balance,
        WALLET_STATE: existingWallet.wallet_state
      });
    }

    // Create new wallet if not exists
    const wallet = new Wallet({
      owner_name,
      USERID,
      wallet_creation_date: creationDate || Date.now()
    });
    await wallet.save();
    
    res.json({ 
      message: "New wallet created", 
      WALLET_ID: wallet._id,
      WALLET_CREATION_DATE: wallet.wallet_creation_date,
      WALLET_BALANCE: wallet.wallet_balance,
      WALLET_STATE: wallet.wallet_state
    });
    console.log(Date.now(),"✅ Wallet Created: ",wallet._id);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Wallet
router.post("/getWallet", async (req, res) => {
  try {
    const { walletID } = req.body;
    const wallet = await Wallet.findById(walletID);
    if (!wallet) return res.status(404).json({ error: "Wallet not found" });

    res.json({
      WALLET_ID: wallet._id,
      WALLET_CREATION_DATE: wallet.wallet_creation_date,
      WALLET_BALANCE: wallet.wallet_balance,
      WALLET_STATE: wallet.wallet_state
    });
    console.log(Date.now(),"✅ Wallet Fetched: ",wallet._id);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Wallet Balance
router.post("/updateWallet", async (req, res) => {
  try {
    const { WALLET_ID, NEW_BALANCE } = req.body;
    const wallet = await Wallet.findById(WALLET_ID);
    if (!wallet) return res.status(404).json({ error: "Wallet not found" });

    const oldBalance = wallet.wallet_balance;
    wallet.wallet_balance = NEW_BALANCE;
    await wallet.save();

    res.json({
      IS_UPDATED: true,
      OLD_BALANCE: oldBalance,
      NEW_BALANCE: wallet.wallet_balance,
      DRIFT_BALANCE: wallet.wallet_balance - oldBalance
    });
    console.log(Date.now(),"✅ Wallet Updated: ",wallet._id,oldBalance,wallet.wallet_balance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete Wallet
router.post("/deleteWallet", async (req, res) => {
  try {
    const { WALLET_ID } = req.body;
    const result = await Wallet.findByIdAndDelete(WALLET_ID);
    if (!result) return res.status(404).json({ error: "Wallet not found" });

    res.json({ IS_DELETED: true });
    console.log(Date.now(),"✅ Wallet Deleted: ",WALLET_ID);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
