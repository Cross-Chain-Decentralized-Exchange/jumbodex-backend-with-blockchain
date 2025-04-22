import {ethers} from "ethers";
import {abi as BridgeVaultABI} from "../../../hardhat/artifacts/contracts/bridge/BridgeVault.sol/BridgeVault.json";
import {handleTokenLockedEvent} from "../../services/bridge.service";
import rawChains from "../../src/config/chains.json";
import { ChainConfig } from "../../types/types";


type ChainsConfig = Record<string, ChainConfig>;

const chains: ChainsConfig = rawChains;

const activeListeners: Record<string, ethers.Contract> = {};


/**
 * Listen to TokenLocked events on a given source chain.
 * When triggered, initiate mint on JumboChain via bridgeService with nonce tracking.
 * 
 * @param {string} chainKey - e.g., 'bsc', 'polygon', 'arbitrum'
 */


const listenToTokenLocked = (chainKey: string): Promise<void> => {
  const config = chains[chainKey];
  if (!config?.rpc || !config?.contracts?.bridgeVault) {
    return Promise.reject(new Error(`Missing RPC or bridgeVault config for chain: ${chainKey}`));
  }

  const provider = new ethers.JsonRpcProvider(config.rpc);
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

      const txHash = await handleTokenLockedEvent({
        token,
        sender,
        recipient,
        amount,
        nonce,
        sourceChainId,
        destinationChainId
      });

      if (txHash!) {
        console.log(`✅ Minted on JumboChain via ${chainKey} | Tx: ${txHash}`);
      } else {
        console.log(`⚠️ Duplicate nonce skipped: ${nonce} on ${chainKey}`);
      }

    } catch (err) {
      console.error(`❌ Error processing TokenLocked on ${chainKey} [nonce ${nonce}]:`, err);
    }
  });

  activeListeners[chainKey] = bridgeVault;

  return Promise.resolve();
}


const startListenersForAllChains = (): void => {

  try {

    Object.keys(chains).forEach((chainKey) => {

      if (chains[chainKey]?.contracts?.bridgeVault) {

        listenToTokenLocked(chainKey).catch((err) => {

          console.error(`❌ Failed to start listener for ${chainKey}:`, err.message);

        });
      }
    });
    
  } catch (error) {

    console.log(error);
    
  }
  
}




export default startListenersForAllChains;





/**
 * Polls for TokenLocked events using getLogs instead of .on()
 */

// const POLL_INTERVAL = 8000; // 8 seconds
// const activePollers: Record<string, boolean> = {};

// const listenToTokenLockedPolling = async (chainKey: string): Promise<void> => {
//   const config = chains[chainKey];
//   if (!config?.rpc || !config?.contracts?.bridgeVault) {
//     throw new Error(`Missing RPC or bridgeVault config for chain: ${chainKey}`);
//   }

//   const provider = new ethers.JsonRpcProvider(config.rpc);
//   const contract = new ethers.Contract(config.contracts.bridgeVault, BridgeVaultABI, provider);
// // const topic = contract.getEvent("TokenLocked").topicHash;

// const topic = ethers.id("TokenLocked(address,address,address,uint256,uint256,uint256,uint256)");

//   let fromBlock = await provider.getBlockNumber();
//   activePollers[chainKey] = true;

//   console.log(`📡 Polling TokenLocked events on ${chainKey} starting from block ${fromBlock}...`);

//   const poll = async () => {
//     if (!activePollers[chainKey]) return;

//     try {
//       const toBlock = await provider.getBlockNumber();

//       if (toBlock > fromBlock) {
//         const logs = await provider.getLogs({
//           address: config.contracts!.bridgeVault,
//           topics: [topic],
//           fromBlock: fromBlock + 1,
//           toBlock: toBlock,
//         });

//         logs.forEach((log) => {
//           const parsed = contract.interface.parseLog(log);
//           const { token, sender, recipient, amount, nonce, sourceChainId, destinationChainId } = parsed!.args;

//           console.log(`🔔 TokenLocked [${chainKey}]`, {
//             token,
//             sender,
//             recipient,
//             amount: amount.toString(),
//             nonce: nonce.toString(),
//           });

//           handleTokenLockedEvent({
//             token,
//             sender,
//             recipient,
//             amount,
//             nonce,
//             sourceChainId,
//             destinationChainId
//           })
//             .then((txHash) => {
//               if (txHash!) {
//                 console.log(`✅ Minted on JumboChain via ${chainKey} | Tx: ${txHash}`);
//               } else {
//                 console.log(`⚠️ Duplicate nonce skipped: ${nonce} on ${chainKey}`);
//               }
//             })
//             .catch((err) => {
//               console.error(`❌ Error processing TokenLocked on ${chainKey} [nonce ${nonce}]:`, err);
//             });
//         });

//         fromBlock = toBlock;
//       }
//     } catch (err) {
//       console.error(`❌ Polling error on ${chainKey}:`, err);
//     }

//     setTimeout(poll, POLL_INTERVAL);
//   };

//   poll();
// };


// const startListenersForAllChains = (): void => {
//   try {
//     Object.keys(chains).forEach((chainKey) => {
//       if (chains[chainKey]?.contracts?.bridgeVault) {
//         listenToTokenLockedPolling(chainKey).catch((err) => {
//           console.error(`❌ Failed to start listener for ${chainKey}:`, err.message);
//         });
//       }
//     });
//   } catch (error) {
//     console.log("❌ Error starting listeners:", error);
//   }
// };