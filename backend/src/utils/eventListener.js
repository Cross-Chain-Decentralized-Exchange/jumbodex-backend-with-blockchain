const { ethers } = require("ethers");
const BridgeVaultABI = require("../abi/BridgeVault.json");
const bridgeService = require("../services/bridgeService");
const chains = require("../../config/chains.json");

const activeListeners = {};

/**
 * Listen to TokenLocked events on a given source chain.
 * When triggered, initiate mint on JumboChain via bridgeService.
 * 
 * @param {string} chainKey - e.g., 'bsc', 'polygon', etc.
 */
async function listenToTokenLocked(chainKey) {
  const config = chains[chainKey];
  if (!config?.rpc || !config?.contracts?.bridgeVault) {
    throw new Error(`Missing config for chain ${chainKey}`);
  }

  const provider = new ethers.providers.JsonRpcProvider(config.rpc);
  const bridgeVault = new ethers.Contract(config.contracts.bridgeVault, BridgeVaultABI, provider);

  console.log(`📡 Listening for TokenLocked events on ${chainKey}...`);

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
      console.log(`🔔 TokenLocked on ${chainKey}:`, {
        token, sender, recipient, amount: amount.toString(), nonce: nonce.toString()
      });

      const txHash = await bridgeService.mintWrappedToken({
        originalToken: token,
        recipient,
        amount,
        sourceChainId,
        nonce
      });

      console.log(`✅ Minted wrapped token on JumboChain | Tx: ${txHash}`);
    } catch (err) {
      console.error(`❌ Failed to mint for nonce ${nonce.toString()} on ${chainKey}:`, err.message);
    }
  });

  activeListeners[chainKey] = bridgeVault;
}

function startListenersForAllChains() {
  Object.keys(chains).forEach((chainKey) => {
    if (chains[chainKey]?.contracts?.bridgeVault) {
      listenToTokenLocked(chainKey).catch(console.error);
    }
  });
}

module.exports = {
  startListenersForAllChains
};

