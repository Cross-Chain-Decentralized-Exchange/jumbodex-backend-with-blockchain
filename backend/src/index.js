require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Route modules
const bridgeRoutes = require("./routes/bridgeRoutes");
const stakingRoutes = require("./routes/stakingRoutes");

// Listener for cross-chain bridge events
const { startListenersForAllChains } = require("./utils/eventListener");

const app = express();
const PORT = process.env.PORT || 4000;

// 🔧 Middleware
app.use(cors());
app.use(express.json());

// ✅ Routes
app.use("/bridge", bridgeRoutes);
app.use("/staking", stakingRoutes);

// 🏥 Health check
app.get("/", (req, res) => res.send("🟢 JumboBridge API is running"));

// 🚀 Start server
async function start() {
  try {
    // Connect MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("✅ Connected to MongoDB");

    // Start Express server
    app.listen(PORT, () => {
      console.log(`🚀 API server listening on http://localhost:${PORT}`);
    });

    // Start listening to on-chain events
    startListenersForAllChains();
  } catch (err) {
    console.error("❌ Startup Error:", err);
    process.exit(1);
  }
}

start();

