// import {ethers} from "ethers";
// import rawChains from "../../../src/config/chains.json";
// import {abi as JumboBridgeABI} from "../ABIs/jumboBridge.json";
// import {abi as BridgeVaultABI} from "../ABIs/bridgeVault.json";
// import { getProvider } from "../providers/web3.providers";

// import { configDotenv } from "dotenv";
// import { ChainConfig } from "../../../types/types";

// configDotenv();


// type ChainsConfig = Record<string, ChainConfig>;

// const chains: ChainsConfig = rawChains;

// const listenToBurnEvents = async(): Promise<void> => {
//   const provider = getProvider("jumbochain");
//   const contract = new ethers.Contract(
//     chains?.jumbochain?.contracts!.jumboBridge,
//     JumboBridgeABI,
//     provider
//   );

//   contract.on("Burned", async (sender, wrappedToken, amount, destination, targetChainId, event) => {
//     try {
//       // const nonce = event?.args?.nonce?.toNumber(); // if emitted
//       // const nonce = BigInt(5);
//       const burnTxHash = event?.log?.transactionHash;
//       const provider = new ethers.JsonRpcProvider(chains["jumbochain"].rpc);

//       const contract = new ethers.Contract(chains['jumbochain'].contracts!.jumboBridge, JumboBridgeABI, provider);

//       const originalToken = await contract!.wrappedToOriginal(wrappedToken); 

//       // const {args} = event;

//       const message = ethers.solidityPackedKeccak256(
//         ["address", "address", "uint256", "string", "address"],
//         [originalToken, destination, amount, burnTxHash, chains["flow"].contracts!.bridgeVault]
//       );
//       // const message = ethers.solidityPackedKeccak256(
//       //   ["address", "address", "uint256", "uint256", "string", "address"],
//       //   [originalToken, destination, amount, nonce , burnTxHash, chains["flow"].contracts!.bridgeVault]
//       // );

//       const wallet = new ethers.Wallet(process.env.JUMBO_RELAYER_PK!);
//       // const signature = await wallet.signMessage(ethers.arrayify(message));
//       const signature = await wallet.signMessage(ethers.getBytes(message));

//       // Submit unlock tx to source chain vault
//       // const sourceProvider = getProvider(destination);
//       const sourceProvider = getProvider("flow");
//       const signer = wallet.connect(sourceProvider);


//       const vault = new ethers.Contract(
//         // chains[destination].contracts!.bridgeVault,
//         chains["flow"].contracts!.bridgeVault,
//         BridgeVaultABI,
//         signer
//       );

//       const tx = await vault.unlockToken(
//         originalToken,
//         destination,
//         amount,
//         // nonce,
//         burnTxHash,
//         signature
//       );
//       await tx.wait();

//       console.log("✅ Unlocked original token on source chain");
//     } catch (err) {
//       console.error("❌ Failed to unlock token:", err);
//     }
//   });

//   // const events = await contract?.queryFilter("Burned");

//   // console.log(events);

// }

// export default listenToBurnEvents;




import {ethers} from "ethers";
import rawChains from "../../../src/config/chains.json";
import {abi as JumboBridgeABI} from "../ABIs/jumboBridge.json";
import {abi as BridgeVaultABI} from "../ABIs/bridgeVault.json";
import { getProvider } from "../providers/web3.providers";

import { configDotenv } from "dotenv";
import { ChainConfig } from "../../../types/types";

configDotenv();


type ChainsConfig = Record<string, ChainConfig>;

const chains: ChainsConfig = rawChains;

const listenToBurnEvents = async(): Promise<void> => {
  const provider = getProvider("jumbochain");
  const contract = new ethers.Contract(
    chains?.jumbochain?.contracts!.jumboBridge,
    JumboBridgeABI,
    provider
  );

  const processingBurns = new Set<string>();
  


  contract.on("Burned", async (sender, wrappedToken, amount, destination, targetChainId, event) => {

    const burnTxHash = event?.log?.transactionHash;

      console.log("the process burns set value is from line 122", processingBurns)


        if (processingBurns.has(burnTxHash)) {
            console.log("⚠️ Already processing this burnTxHash:", burnTxHash);
            return;
        }else{

            try {
      // const nonce = event?.args?.nonce?.toNumber(); // if emitted
      // const nonce = BigInt(5);

      
      processingBurns.add(burnTxHash);

      console.log("the process burns set value is from line 135", processingBurns)

      const provider = new ethers.JsonRpcProvider(chains["jumbochain"].rpc);

      const contract = new ethers.Contract(chains['jumbochain'].contracts!.jumboBridge, JumboBridgeABI, provider);

      const originalToken = await contract!.wrappedToOriginal(wrappedToken); 

      // const {args} = event;

      // console.log("The raw chains are", rawChains);

    
      console.log("The amount we are getting from burn event is", amount);


      const chainName: string = Object.entries(rawChains)?.find(([_, chain]) => chain?.chainId === Number(targetChainId))?.[0] as string;

      console.log("The chainName we are getting is", chainName);

      const message = ethers.solidityPackedKeccak256(
        ["address", "address", "uint256", "string", "address"],
        [originalToken, destination, amount, burnTxHash, chains[chainName].contracts!.bridgeVault]
      );
      // const message = ethers.solidityPackedKeccak256(
      //   ["address", "address", "uint256", "uint256", "string", "address"],
      //   [originalToken, destination, amount, nonce , burnTxHash, chains["flow"].contracts!.bridgeVault]
      // );

      const wallet = new ethers.Wallet(process.env.JUMBO_RELAYER_PK!);
      // const signature = await wallet.signMessage(ethers.arrayify(message));
      const signature = await wallet.signMessage(ethers.getBytes(message));

      // Submit unlock tx to source chain vault
      // const sourceProvider = getProvider(destination);
      const sourceProvider = getProvider(chainName);
      const signer = wallet.connect(sourceProvider);




      const vault = new ethers.Contract(
        // chains[destination].contracts!.bridgeVault,
        chains[chainName].contracts!.bridgeVault,
        BridgeVaultABI,
        signer
      );

      const tx = await vault.unlockToken(
        originalToken,
        destination,
        amount,
        // nonce,
        burnTxHash,
        signature
      );
      await tx.wait();

      console.log("✅ Unlocked original token on source chain");
    } catch (err) {
      console.error("❌ Failed to unlock token:", err);
    }
    finally{

      processingBurns?.delete(burnTxHash);

    }


        }

  
  });

  // const events = await contract?.queryFilter("Burned");

  // console.log(events);

}

export default listenToBurnEvents;
