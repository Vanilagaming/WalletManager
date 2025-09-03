import mongoose from "mongoose";

const WalletSchema = new mongoose.Schema({
  owner_name: String,
  USERID: String,
  wallet_creation_date: { type: Date, default: Date.now },
  wallet_balance: { type: Number, default: 0 },
  wallet_state: { type: Boolean, default: true }
});

export default mongoose.model("Wallet", WalletSchema);
