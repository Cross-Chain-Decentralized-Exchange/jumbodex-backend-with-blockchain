const bridgeService = require("../services/bridgeService");

/**
 * Mint wrapped tokens on JumboChain after lock event is confirmed on source chain.
 * @route POST /bridge/mint
 */
exports.mintWrappedToken = async (req, res) => {
  try {
    const { originalToken, recipient, amount, sourceChainId, nonce } = req.body;

    const txHash = await bridgeService.mintWrappedToken({
      originalToken,
      recipient,
      amount,
      sourceChainId,
      nonce
    });

    res.status(200).json({ success: true, txHash });
  } catch (err) {
    console.error("Error in mintWrappedToken:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

/**
 * Burn wrapped tokens on JumboChain to prepare for withdrawal on source chain.
 * @route POST /bridge/burn
 */
exports.burnWrappedToken = async (req, res) => {
  try {
    const { wrappedToken, amount, destination, targetChainId } = req.body;

    const txHash = await bridgeService.burnWrappedToken({
      wrappedToken,
      amount,
      destination,
      targetChainId
    });

    res.status(200).json({ success: true, txHash });
  } catch (err) {
    console.error("Error in burnWrappedToken:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

/**
 * Fetch bridge status for a given lock nonce or transaction hash.
 * @route GET /bridge/status/:nonce
 */
exports.getBridgeStatus = async (req, res) => {
  try {
    const nonce = req.params.nonce;
    const status = await bridgeService.getBridgeStatus(nonce);
    res.status(200).json({ success: true, status });
  } catch (err) {
    console.error("Error in getBridgeStatus:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

