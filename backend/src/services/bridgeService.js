const { ethers } = require("ethers");
const JumboBridgeABI = require("../abi/JumboBridge.json"); // ABI of deployed JumboBridge
const chains = require("../../config/chains.json"); // chain configs (RPC, contract addresses)
const UserBridgeStats = require("../models/UserBridgeStats");

const provider = new ethers.providers.JsonRpcProvider(chains.jumbochain.rpc);
const bridgeContract = new ethers.Contract(
  chains.jumbochain.contracts.jumboBridge,
  JumboBridgeABI,
  provider
);

// Use environment-secured signer
const signer = new ethers.Wallet(process.env.JUMBO_RELAYER_PK, provider);
const bridgeWithSigner = bridgeContract.connect(signer);

/**
 * Mint wrapped token on JumboChain
 */
exports.mintWrappedToken = async ({ originalToken, recipient, amount, sourceChainId, nonce }) => {
  try {
    const tx = await bridgeWithSigner.mintWrappedToken(
      originalToken,
      recipient,
      amount,
      sourceChainId,
      nonce
    );
    console.log("✅ Mint Tx sent:", tx.hash);
    await tx.wait();
    return tx.hash;
  } catch (err) {
    console.error("❌ Error in mintWrappedToken:", err);
    throw err;
  }
};

/**
 * Burn wrapped token on JumboChain
 */
exports.burnWrappedToken = async ({ wrappedToken, amount, destination, targetChainId }) => {
  try {
    const tx = await bridgeWithSigner.burnWrappedToken(
      wrappedToken,
      amount,
      destination,
      targetChainId
    );
    console.log("🔥 Burn Tx sent:", tx.hash);
    await tx.wait();
    return tx.hash;
  } catch (err) {
    console.error("❌ Error in burnWrappedToken:", err);
    throw err;
  }
};

/**
 * Get bridge transaction status by nonce
 */
exports.getBridgeStatus = async (nonce) => {
  try {
    // Placeholder: Replace with DB lookup or actual status query if needed
    return {
      nonce,
      status: "processed",
      updatedAt: new Date().toISOString()
    };
  } catch (err) {
    console.error("❌ Error in getBridgeStatus:", err);
    throw err;
  }
};

/**
 * Sync nonce from TokenLocked event and mint wrapped token on JumboChain
 */
exports.handleTokenLockedEvent = async ({
  token,
  sender,
  recipient,
  amount,
  nonce,
  sourceChainId,
  destinationChainId
}) => {
  try {
    const existing = await UserBridgeStats.findOne({ userAddress: recipient });

    if (existing && existing.lastProcessedNonce >= nonce) {
      console.warn(`⚠️ Nonce ${nonce} already processed for ${recipient}`);
      return;
    }

    // Mint wrapped token
    const txHash = await exports.mintWrappedToken({
      originalToken: token,
      recipient,
      amount,
      sourceChainId,
      nonce
    });

    // Update bridge stats in MongoDB
    await UserBridgeStats.findOneAndUpdate(
      { userAddress: recipient },
      {
        $set: {
          userAddress: recipient,
          lastProcessedNonce: nonce,
          lastToken: token,
          sourceChainId,
          destinationChainId,
          lastTxHash: txHash,
          lastUpdated: new Date()
        }
      },
      { upsert: true }
    );

    console.log(`📝 Nonce ${nonce} recorded for user ${recipient}`);
    return txHash;
  } catch (err) {
    console.error(`❌ Failed to handleTokenLockedEvent for nonce ${nonce}:`, err.message);
    throw err;
  }
};
