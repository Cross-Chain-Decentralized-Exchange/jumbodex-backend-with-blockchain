import mongoose from "mongoose";

const BlockTrackerSchema = new mongoose.Schema({
  chainKey: { type: String, required: true, unique: true },
  lastBlock: { type: Number, required: true }
});

export default mongoose.model("BlockTracker", BlockTrackerSchema);