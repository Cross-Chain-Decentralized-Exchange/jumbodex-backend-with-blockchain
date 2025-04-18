const { ethers } = require("ethers");
const chains = require("../../config/chains.json");

const providers = {};

/**
 * Initialize providers for each configured chain.
 * Assumes chains.json structure:
 * {
 *   "jumbochain": { "rpc": "https://...", ... },
 *   "bsc": { "rpc": "https://...", ... },
 *   ...
 * }
 */
Object.keys(chains).forEach((chainKey) => {
  const rpcUrl = chains[chainKey].rpc;
  providers[chainKey] = new ethers.providers.JsonRpcProvider(rpcUrl);
});

/**
 * Get provider for a given chain key.
 * @param {string} chainKey - e.g., 'jumbochain', 'bsc'
 * @returns {ethers.providers.JsonRpcProvider}
 */
function getProvider(chainKey) {
  if (!providers[chainKey]) {
    throw new Error(`No provider configured for chain: ${chainKey}`);
  }
  return providers[chainKey];
}

module.exports = {
  getProvider,
  allProviders: providers
};

