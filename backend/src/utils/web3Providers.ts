import {ethers} from "ethers";
import rawChains from "../../src/config/chains.json";
import { ChainConfig } from "../../types/types";

type ChainsConfig = Record<string, ChainConfig>;

const chains: ChainsConfig = rawChains;

const providers: Record<string, ethers.JsonRpcProvider> = {};


Object.keys(chains).forEach((chainKey) => {
  const rpcUrl = chains[chainKey].rpc;
  providers[chainKey] = new ethers.JsonRpcProvider(rpcUrl);
});

/**
 * Get provider for a given chain key.
 * @param {string} chainKey - e.g., 'jumbochain', 'bsc'
 * @returns {ethers.providers.JsonRpcProvider}
 */
const getProvider = (chainKey: string) => {
  if (!providers[chainKey]) {
    throw new Error(`No provider configured for chain: ${chainKey}`);
  }
  return providers[chainKey];
}

export {getProvider, providers}



