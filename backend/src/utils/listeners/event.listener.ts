import rawChains from "../../config/chains.json";
import { ChainConfig} from "../../../types/types";
import listenToBurnEvents from "./burn.listener";
import listenToTokenLocked from "./locked.listener";


type ChainsConfig = Record<string, ChainConfig>;

const chains: ChainsConfig = rawChains;



/**
 * Listen to TokenLocked events on a given source chain.
 * When triggered, initiate mint on JumboChain via bridgeService with nonce tracking.
 * 
 * @param {string} chainKey - e.g., 'bsc', 'polygon', 'arbitrum'
 */




const startListenersForAllChains = async(): Promise<void> => {

  try {

    Object.keys(chains).forEach(async(chainKey) => {

      if (chains[chainKey]?.contracts?.bridgeVault) {

        await listenToTokenLocked(chainKey).catch((err) => {

          console.error(`❌ Failed to start listener for ${chainKey}:`, err.message);

        });
      }
    });

    await listenToBurnEvents().catch((err) => {

          console.log("❌ Failed to start listener for Burn Events", err)

        })
    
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


/* bridgeVault.on("TokenLocked", async (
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



    // const txHash = await handleTokenLockedEvent({
    //   token,
    //   sender,
    //   recipient,
    //   amount,
    //   nonce,
    //   sourceChainId,
    //   destinationChainId
    // });

    // if (txHash!) {
    //   console.log(`✅ Minted on JumboChain via ${chainKey} | Tx: ${txHash}`);
    // } else {
    //   console.log(`⚠️ Duplicate nonce skipped: ${nonce} on ${chainKey}`);
    // }

  } catch (err) {
    console.error(`❌ Error processing TokenLocked on ${chainKey} [nonce ${nonce}]:`, err);
  }
});*/




  // const listenToTokenLocked = async(chainKey: string): Promise<void> => {

  //   try {
      
  //     // const contract = await getContractInstance(rawChains?.flow?.contracts?.bridgeVault, BridgeVaultABI);

  //     const config = chains[chainKey];

  //     const provider = new ethers.JsonRpcProvider(config.rpc);

  //     const contract = new ethers.Contract(config.contracts!.bridgeVault, BridgeVaultABI, provider);

  //     await provider.on('debug', (error) => {

  //     console.log(error)
  //     });
  //     // contract.on("TokenLocked", (...args) => {
  //     //   const event = args[args.length - 1]; // full event object is last
  //     //   const parsedArgs = event.args;
  
  //     //   if (!parsedArgs) {
  //     //     console.warn("⚠️ Event args missing.");
  //     //     return;
  //     //   }
  
  //     //   console.log("🔒 TokenLocked Event Detected:");
  //     //   console.log("Token:", parsedArgs[0]);
  //     //   console.log("Sender:", parsedArgs[1]);
  //     //   console.log("Recipient:", parsedArgs[2]);
  //     //   console.log("Amount:", parsedArgs[3].toString());
  //     //   console.log("Nonce:", parsedArgs[4].toString());
  //     //   console.log("Timestamp:", parsedArgs[5].toString());
  //     //   console.log("Source Chain ID:", parsedArgs[6].toString());
  //     //   console.log("Destination Chain ID:", parsedArgs[7].toString());
  
  //     //   // ✅ Do your real-time processing here
  //     //   // await processEvent(parsedArgs);
  //     // });
  
  //     console.log("✅ Listening for TokenLocked events...");
  //   } catch (error) {
  //     console.error("❌ Error setting up listener:", error);
  //   }
  // };