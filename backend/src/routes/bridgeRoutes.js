const express = require("express");
const router = express.Router();

const bridgeController = require("../controllers/bridgeController");

// @route   POST /bridge/mint
// @desc    Mint wrapped tokens on JumboChain
router.post("/mint", bridgeController.mintWrappedToken);

// @route   POST /bridge/burn
// @desc    Burn wrapped tokens on JumboChain for withdrawal
router.post("/burn", bridgeController.burnWrappedToken);

// @route   GET /bridge/status/:nonce
// @desc    Fetch status of bridge transfer using nonce
router.get("/status/:nonce", bridgeController.getBridgeStatus);

module.exports = router;

