import  startListenersForAllChains from "./src/utils/listeners/event.listener";
import { configDotenv } from "dotenv";

configDotenv();

console.log("🔁 JumboBridge Relayer Worker Starting...");
console.log("🟢 Environment:", process.env.NODE_ENV || "development");

(async () => {
  try {
    // Start all chain listeners
    // startListenersForAllChains();

    // Optional: display relayer address
    if (process.env.JUMBO_RELAYER_PK) {
      const { ethers } = require("ethers");
      const relayer = new ethers.Wallet(process.env.JUMBO_RELAYER_PK);
      console.log("🤖 Relayer address:", relayer.address);
    }

    console.log("📡 Bridge event listeners initialized.");
  } catch (err) {
    console.error("❌ Worker startup error:", err);
    process.exit(1);
  }
})();
