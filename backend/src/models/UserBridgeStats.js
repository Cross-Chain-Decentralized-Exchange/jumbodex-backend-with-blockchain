const mongoose = require("mongoose");

const userBridgeStatsSchema = new mongoose.Schema({
  userAddress: {
    type: String,
    required: true,
    index: true
  },
  totalBridged: {
    type: String, // Store as string for BigNumber compatibility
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
    default: Date.now
  }

  lastProcessedNonce: {
  type: Number,
  default: 0
}
});

module.exports = mongoose.model("UserBridgeStats", userBridgeStatsSchema);

