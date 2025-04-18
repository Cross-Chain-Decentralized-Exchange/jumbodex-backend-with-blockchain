const { ethers } = require("ethers");
const BridgeVaultABI = require("../abi/BridgeVault.json");
const bridgeService = require("../services/bridgeService");
const chains = require("../../config/chains.json");

const activeListeners = {};

/**
 * Listen to TokenLocked events on a given source chain.
 * When triggered, initiate mint on JumboChain via bridgeService with nonce tracking.
 * 
 * @param {string} chainKey - e.g., 'bsc', 'polygon', 'arbitrum'
 */
async function listenToTokenLocked(chainKey) {
  const config = chains[chainKey];
  if (!config?.rpc || !config?.contracts?.bridgeVault) {
    throw new Error(`Missing RPC or bridgeVault config for chain: ${chainKey}`);
  }

  const provider = new ethers.providers.JsonRpcProvider(config.rpc);
  const bridgeVault = new ethers.Contract(config.contracts.bridgeVault, BridgeVaultABI, provider);

  console.log(`📡 Listening to TokenLocked events on ${chainKey}...`);

  bridgeVault.on("TokenLocked", async (
    token,
    sender,
    recipient,
    amount,
    nonce,
    timestamp,
    sourceChainId,
    destinationChainId
  ) => {
    try {
      console.log(`🔔 TokenLocked on ${chainKey}`, {
        token,
        sender,
        recipient,
        amount: amount.toString(),
        nonce: nonce.toString()
      });

      const txHash = await bridgeService.handleTokenLockedEvent({
        token,
        sender,
        recipient,
        amount,
        nonce,
        sourceChainId,
        destinationChainId
      });

      if (txHash) {
        console.log(`✅ Minted on JumboChain via ${chainKey} | Tx: ${txHash}`);
      } else {
        console.log(`⚠️ Duplicate nonce skipped: ${nonce} on ${chainKey}`);
      }

    } catch (err) {
      console.error(`❌ Error processing TokenLocked on ${chainKey} [nonce ${nonce}]:`, err.message);
    }
  });

  activeListeners[chainKey] = bridgeVault;
}

/**
 * Starts listeners for all chains defined in chains.json
 */
function startListenersForAllChains() {
  Object.keys(chains).forEach((chainKey) => {
    if (chains[chainKey]?.contracts?.bridgeVault) {
      listenToTokenLocked(chainKey).catch((err) => {
        console.error(`❌ Failed to start listener for ${chainKey}:`, err.message);
      });
    }
  });
}

module.exports = {
  startListenersForAllChains
};
