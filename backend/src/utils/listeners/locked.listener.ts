import { ethers , EventLog} from "ethers";
import { ChainConfig, EventDetails } from "../../../types/types";
import {abi as BridgeVaultABI} from "../ABIs/bridgeVault.json";
import rawChains from "../../config/chains.json";
import { handleTokenLockedEvent } from "../../../services/bridge.service";

import { getLastBlock, updateLastBlock } from "../../../controllers/block.controller";



type ChainsConfig = Record<string, ChainConfig>;

const chains: ChainsConfig = rawChains;

const activeListeners: Record<string, ethers.Contract> = {};

// const listenToTokenLocked = async(chainKey: string): Promise<void> => {
//     const config = chains[chainKey];
//     if (!config?.rpc || !config?.contracts?.bridgeVault) {
//       return Promise.reject(new Error(`Missing RPC or bridgeVault config for chain: ${chainKey}`));
//     }
  
//     // const provider = new ethers.WebSocketProvider("wss://rest-testnet.onflow.org/v1/ws");

//     const provider = new ethers.JsonRpcProvider(config.rpc);

  
//     const bridgeVault = new ethers.Contract(config.contracts.bridgeVault, BridgeVaultABI, provider);
  
//     console.log(`📡 Listening to TokenLocked events on ${chainKey}...`);

//     // bridgeVault?.on("TokenLocked", async(token, sender, recipient, amount, nonce, timestamp, sourceChainId, destinationChainId, event) => {

  
//     const events = await bridgeVault.queryFilter("TokenLocked");
  
//     if(events?.length === 0){
  
//       console.log("There are no events to show");
  
//       return;
  
//     }
  
//     const eventLog = events[events?.length - 1];
  
//     const args: EventLog = eventLog as EventLog;
  
//     const [token, sender, recipient, amount, nonce, timestamp, sourceChainId , destinationChainId] = args?.args;
  
//     const eventDetails: EventDetails = {
  
//         token,
//         sender,
//         recipient,
//         amount: amount,
//         nonce: parseInt(nonce),
//         timestamp: new Date(Number(timestamp) * 1000)?.toLocaleDateString("en-US", {year: "numeric", month: "short", day: "numeric"}),
//         sourceChainId: parseInt(sourceChainId),
//         destinationChainId: parseInt(destinationChainId)
  
//     }
  
//     console.log(eventDetails)
  
//         const txHash = await handleTokenLockedEvent({
//           token: eventDetails?.token,
//           sender: eventDetails?.sender,
//           recipient: eventDetails?.recipient,
//           amount: eventDetails?.amount,
//           nonce: eventDetails?.nonce,
//           sourceChainId: eventDetails?.sourceChainId,
//           destinationChainId: eventDetails?.destinationChainId
//         });
  
//         if (txHash!) {
//           console.log(`✅ Minted on JumboChain via ${chainKey} | Tx: ${txHash}`);
//         } else {
//           console.log(`⚠️ Duplicate nonce skipped: ${nonce} on ${chainKey}`);
//         }
  
//     activeListeners[chainKey] = bridgeVault;
  
//     return Promise.resolve();
// }



// const listenToTokenLocked = async(chainKey: string): Promise<void> => {

//   try {
    
//     fcl.config({
//       // "accessNode.api": "https://testnet.evm.nodes.onflow.org", // or testnet endpoint
//       "accessNode.api": "https://rest-testnet.onflow.org", // or testnet endpoint
//       "fcl.eventPollRate": 3000 // Poll every 3 seconds
//     });
    
//     const contractAddress = "9A888C2B8074994A5A1043859caECF0B2eB9E7ab".toLowerCase();
//     const contractName = "BridgeVault";
//     const eventName = "TokenLocked";
//     const event = `A.${contractAddress}.${contractName}.${eventName}`;
    
//     console.log(
//       `Listening for event "${eventName}" from "${contractName}" deployed on account 0x${contractAddress}`
//     );
    
//     fcl.events(event).subscribe(async (eventData) => {

//       console.log("Is it inside this function??")
//       console.log(eventData);

      
//     });


//     // fcl.config({
//     //   "accessNode.api": "https://rest-mainnet.onflow.org",
//     //   // we will set the poll rate for events to 3 seconds
//     //   "fcl.eventPollRate": 3000
//     // });
    
//     // // FlowFees is the most active contract, since every transaction will
//     // // trigger "FeesDeducted" event, so it will be easier to see that our code
//     // // is working correctly
//     // const contractAddress = "f919ee77447b7497";
//     // const contractName = "FlowFees";
//     // const eventName = "FeesDeducted";
//     // // Event name consist of 2 or 4 parts
//     // // 2 part event name have only system events
//     // // For deployed contract, event should be constructed from 4 parts
//     // // - "A" prefix, stands for "account"
//     // // - address where contract, holding definition of event is deployed
//     // // - contract name
//     // // - event name
//     // const event = `A.${contractAddress}.${contractName}.${eventName}`;
    
//     // console.log(
//     //   `Listening for event "${eventName}" from "${contractName}" deployed on account 0x${contractAddress}`
//     // );
//     // fcl.events(event).subscribe((eventData) => {
//     //   console.log(eventData);
//     // });

//   } catch (error) {

//     console.log(error);
    
//   }

// }

async function listenToTokenLocked(chainKey: string, pollInterval = 5000) {
  const config = chains[chainKey];
  if (!config?.rpc || !config.contracts?.bridgeVault) {
    console.error(`❌ Missing config for ${chainKey}`);
    return;
  }

  const provider = new ethers.JsonRpcProvider(config.rpc);
  const vault = new ethers.Contract(config.contracts.bridgeVault, BridgeVaultABI, provider);

  let lastProcessedBlock = await getLastBlock(chainKey);
  if (!lastProcessedBlock) {
    lastProcessedBlock = await provider.getBlockNumber();
    await updateLastBlock(chainKey, lastProcessedBlock);
  }

  console.log(`📡 Starting poll for ${chainKey} from block ${lastProcessedBlock}...`);

  setInterval(async () => {
    try {
      const currentBlock = await provider.getBlockNumber();
      if (lastProcessedBlock! >= currentBlock) return;

      const logs = await vault.queryFilter("TokenLocked", lastProcessedBlock! + 1, currentBlock);

      for (const event of logs) {
        const {
          token,
          sender,
          recipient,
          amount,
          nonce,
          sourceChainId,
          destinationChainId
        } = (event as EventLog).args;


          const eventDetails = {

            sender,
            recipient,
            amount: ethers.formatUnits(amount, 18),
            nonce: Number(nonce),
            sourceChainId: Number(sourceChainId),
            destinationChainId: Number(destinationChainId)

          }

          console.log(eventDetails);

        await handleTokenLockedEvent({
          token,
          sender,
          recipient,
          amount,
          nonce: Number(nonce),
          sourceChainId: Number(sourceChainId),
          destinationChainId: Number(destinationChainId)
        });
      }

      lastProcessedBlock = currentBlock;
      await updateLastBlock(chainKey, currentBlock);
    } catch (err) {
      console.error(`❌ Poll error on ${chainKey}:, err`);
    }
  }, pollInterval);
}




export default listenToTokenLocked;