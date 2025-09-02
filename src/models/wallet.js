import mongoose from "mongoose";

const WalletSchema = new mongoose.Schema(
  {
    walletId: { type: String, index: true, unique: true },
    ownerName: { type: String, required: true },
    userId: { type: String, required: true },
    balance: { type: Number, default: 0 },
    state: { type: Boolean, default: true }, // active/inactive
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

export default mongoose.model("Wallet", WalletSchema);
