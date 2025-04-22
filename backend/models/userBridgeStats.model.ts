import mongoose from "mongoose";
import { UserBridgeStats } from "../types/types";

const userBridgeStatsSchema = new mongoose.Schema<UserBridgeStats>({
  userAddress: {
    type: String,
    required: true,
    index: true
  },
  totalBridged: {
    type: String, 
    default: "0"
  },
  lastToken: {
    type: String
  },
  sourceChainId: {
    type: Number
  },
  destinationChainId: {
    type: Number
  },
  lastNonce: {
    type: Number
  },
  lastTxHash: {
    type: String
  },
  lastUpdated: {
    type: Date,
    default: Date.now()
  },

  lastProcessedNonce: {
  type: Number,
  default: 0
}
}, {timestamps: true});

const UserBridgeStats = mongoose.model<UserBridgeStats>("UserBridgeStat", userBridgeStatsSchema);

export default UserBridgeStats;

