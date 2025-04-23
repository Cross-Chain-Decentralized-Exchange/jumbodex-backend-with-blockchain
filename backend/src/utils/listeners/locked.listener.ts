import { ethers , EventLog} from "ethers";
import { ChainConfig, EventDetails } from "../../../types/types";
import {abi as BridgeVaultABI} from "../../../../hardhat/artifacts/contracts/bridge/BridgeVault.sol/BridgeVault.json";
import rawChains from "../../config/chains.json";
import { handleTokenLockedEvent } from "../../../services/bridge.service";
import { getProvider } from "../providers/web3.providers";



type ChainsConfig = Record<string, ChainConfig>;

const chains: ChainsConfig = rawChains;

const activeListeners: Record<string, ethers.Contract> = {};

const listenToTokenLocked = async(chainKey: string): Promise<void> => {
    const config = chains[chainKey];
    if (!config?.rpc || !config?.contracts?.bridgeVault) {
      return Promise.reject(new Error(`Missing RPC or bridgeVault config for chain: ${chainKey}`));
    }
  
    // const provider = new ethers.WebSocketProvider("wss://rest-testnet.onflow.org/v1/ws");

    const provider = new ethers.JsonRpcProvider(config.rpc);

  
    const bridgeVault = new ethers.Contract(config.contracts.bridgeVault, BridgeVaultABI, provider);
  
    console.log(`📡 Listening to TokenLocked events on ${chainKey}...`);

    // bridgeVault?.on("TokenLocked", async(token, sender, recipient, amount, nonce, timestamp, sourceChainId, destinationChainId, event) => {

        
        


  
    const events = await bridgeVault.queryFilter("TokenLocked");
  
    if(events?.length === 0){
  
      console.log("There are no events to show");
  
      return;
  
    }
  
    const eventLog = events[events?.length - 1];
  
    const args: EventLog = eventLog as EventLog;
  
    const [token, sender, recipient, amount, nonce, timestamp, sourceChainId , destinationChainId] = args?.args;
  
    const eventDetails: EventDetails = {
  
        token,
        sender,
        recipient,
        amount: amount,
        nonce: parseInt(nonce),
        timestamp: new Date(Number(timestamp) * 1000)?.toLocaleDateString("en-US", {year: "numeric", month: "short", day: "numeric"}),
        sourceChainId: parseInt(sourceChainId),
        destinationChainId: parseInt(destinationChainId)
  
    }
  
    console.log(eventDetails)
  
        const txHash = await handleTokenLockedEvent({
          token: eventDetails?.token,
          sender: eventDetails?.sender,
          recipient: eventDetails?.recipient,
          amount: eventDetails?.amount,
          nonce: eventDetails?.nonce,
          sourceChainId: eventDetails?.sourceChainId,
          destinationChainId: eventDetails?.destinationChainId
        });
  
        if (txHash!) {
          console.log(`✅ Minted on JumboChain via ${chainKey} | Tx: ${txHash}`);
        } else {
          console.log(`⚠️ Duplicate nonce skipped: ${nonce} on ${chainKey}`);
        }
  
    activeListeners[chainKey] = bridgeVault;
  
    return Promise.resolve();
}




// export async function listenToTokenLocked(chainKey: string) {
//   const config = chains[chainKey];
//   const provider = getProvider(chainKey);

//   const bridgeVault = new ethers.Contract(
//     config.contracts!.bridgeVault,
//     BridgeVaultABI,
//     provider
//   );

//   console.log(`📡 Listening for TokenLocked events on ${chainKey}...`);

//   bridgeVault.on("TokenLocked", async (...args: any[]) => {
//     try {
//       const event = args[args.length - 1]; // last argument is the full event (EventLog)
//       if (!event?.args) {
//         console.warn("⚠️ Event args missing or malformed");
//         return;
//       }

//       const {
//         token,
//         sender,
//         recipient,
//         amount,
//         nonce,
//         timestamp,
//         sourceChainId,
//         destinationChainId
//       } = event.args;

//       console.log("🔐 TokenLocked Event:", {
//         token,
//         sender,
//         recipient,
//         amount: amount.toString(),
//         nonce: nonce.toString()
//       });

//     //   const txHash = await bridgeService.handleTokenLockedEvent({
//     //     token,
//     //     sender,
//     //     recipient,
//     //     amount,
//     //     nonce,
//     //     sourceChainId,
//     //     destinationChainId
//     //   });

//     //   if (txHash) {
//     //     console.log(`✅ Minted wrapped token on JumboChain | Tx: ${txHash}`);
//     //   }

//     } catch (err: any) {
//       console.error(`❌ Error handling TokenLocked event:`, err.message);
//     }
//   });
// }


export default listenToTokenLocked;