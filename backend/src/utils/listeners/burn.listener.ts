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
import keccak256 from "keccak256";

import {MerkleTree} from "merkletreejs";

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




  contract.on("Burned", async (sender, wrappedToken, amount, destination, targetChainId, event) => {

    const burnTxHash = event?.log?.transactionHash;
      try {


      const provider = new ethers.JsonRpcProvider(chains["jumbochain"].rpc);

      const contract = new ethers.Contract(chains['jumbochain'].contracts!.jumboBridge, JumboBridgeABI, provider);

      const originalToken = await contract!.wrappedToOriginal(wrappedToken); 

      // const {args} = event;

      // console.log("The raw chains are", rawChains);

    
      console.log("The amount we are getting from burn event is", amount);


      const chainName: string = Object.entries(rawChains)?.find(([_, chain]) => chain?.chainId === Number(targetChainId))?.[0] as string;

      console.log("The chainName we are getting is", chainName);

      const eventDetails = {

        sender,
        wrappedToken,
        amount,
        destination,
        targetChainId,
        
      }

      // const leave = keccak256(Buffer.concat([

      //   Buffer.from(eventDetails?.amount?.toString()),
      //   Buffer.from(eventDetails?.wrappedToken?.replace(/^0x/, ''), 'hex'),
      //   Buffer.from(eventDetails?.sender?.replace(/^0x/, ''), 'hex'),
      //   Buffer.from(eventDetails?.destination?.replace(/^0x/, ''), 'hex'),
      //   Buffer.from(eventDetails?.targetChainId?.replace(/^0x/, ''), 'hex'),
      
      
      // ]));

      // const merkleTree = new MerkleTree(Array?.from(leave), keccak256, {sortPairs: true});
      // const merkleRoot = merkleTree?.getRoot()?.toString("hex");
      // const proof = merkleTree?.getHexProof(leave[0]?.toString());


      // console.log("Merkle Tree", merkleTree);
      // console.log("Merkle Root", merkleRoot);
      // console.log("Generated Proof", proof);


      const leave = keccak256(Buffer.concat([
  Buffer.from(BigInt(eventDetails?.amount || '0').toString(16).padStart(64, '0'), 'hex'),
  Buffer.from((eventDetails?.wrappedToken || '').toString().replace(/^0x/, ''), 'hex'),
  Buffer.from((eventDetails?.sender || '').toString().replace(/^0x/, ''), 'hex'),
  Buffer.from((eventDetails?.destination || '').toString().replace(/^0x/, ''), 'hex'),
  Buffer.from(eventDetails?.targetChainId.toString(16).padStart(64, '0'), 'hex'),
]));

const leaves = [leave];
const merkleTree = new MerkleTree(leaves, keccak256, { sortPairs: true });
const merkleRoot = merkleTree.getRoot().toString("hex");
const proof = merkleTree.getHexProof(leave);

console.log("Merkle Tree", merkleTree);
console.log("Merkle Root", merkleRoot);
console.log("Generated Proof", proof);

      const message = ethers.solidityPackedKeccak256(
        ["address", "address", "uint256", "string", "address"],
        [originalToken, destination, amount, burnTxHash, chains[chainName].contracts!.bridgeVault]
      );
      // const message = ethers.solidityPackedKeccak256(
      //   ["address", "address", "uint256", "uint256", "string", "address"],
      //   [originalToken, destination, amount, nonce , burnTxHash, chains["flow"].contracts!.bridgeVault]
      // );

      // const wallet = new ethers.Wallet(process.env.JUMBO_RELAYER_PK!);
      // const wallet2 = new ethers.Wallet(process.env.JUMBO_RELAYER_PK_2!);
      // const wallet3 = new ethers.Wallet(process.env.JUMBO_RELAYER_PK_3!);
      // const wallet4 = new ethers.Wallet(process.env.JUMBO_RELAYER_PK_4!);
      // const wallet5 = new ethers.Wallet(process.env.JUMBO_RELAYER_PK_5!);
      // // const signature = await wallet.signMessage(ethers.arrayify(message));

      // const signatures = await Promise.all([

      //       wallet.signMessage(ethers.getBytes(message)),
      //       wallet2.signMessage(ethers.getBytes(message)),
      //       wallet3.signMessage(ethers.getBytes(message)),
      //       wallet4.signMessage(ethers.getBytes(message)),
      //       wallet5.signMessage(ethers.getBytes(message)),

      // ]);

      // console.log("The resulted signatures array is", signatures);

      console.log("The generated message is ", message);

      const customMessage: string = " 0xa207759377c5f1ab4811085775fcc3ad3cda57979ae3634cda6a3062e06c1e0f";

      const signWithEnvKey = (envKey: string | undefined, label: string) => {
    return new Promise<string>(async (resolve, reject) => {
        try {
            // if (!envKey) throw new Error(`Missing private key for ${label}`);
            const wallet = new ethers.Wallet(envKey!);
            // const signature = await wallet.signMessage(ethers.getBytes(message));
            const signature = await wallet.signMessage(ethers.getBytes(customMessage));
            resolve(signature);
        } catch (err) {
            reject(`Error signing with ${label}: ${err}`);
        }
    });
}

const signaturesObjects = await Promise.allSettled([
    signWithEnvKey(process.env.JUMBO_RELAYER_PK_1, "JUMBO_RELAYER_PK"),
    signWithEnvKey(process.env.JUMBO_RELAYER_PK_2, "JUMBO_RELAYER_PK_2"),
    signWithEnvKey(process.env.JUMBO_RELAYER_PK_3, "JUMBO_RELAYER_PK_3"),
    signWithEnvKey(process.env.JUMBO_RELAYER_PK_4, "JUMBO_RELAYER_PK_4"),
    signWithEnvKey(process.env.JUMBO_RELAYER_PK_5, "JUMBO_RELAYER_PK_5"),
]);

console.log("The resulted signatures array is", signaturesObjects);

const signatures = signaturesObjects?.filter((signature) => signature?.status === "fulfilled")?.map((signature) => signature.value);

console.log("The signatures we are getting is", signatures);

const customSignatures = [
  '0xfffb815905e6caf72d826362721a4b9dbf87b30ca66a20a65d62af7f082c4a7263d9264bc43efc1ac6f4909766248078ecd13a9dee1933da8f22ae76fcaa56991b',
  '0x1444e7eb30af40c0c57aede7d5a1f41f5a02e79e6f91bbadf21f1c789691fd2e589e14138ef7d33544ab22252e55e617157c2280a754295227332aa2699fbb4a1c',
  '0x4e317756d57912e0fe0019695ed2bc044134b6407126a3a7da6a5e9af589b6314417511361751429e0ddaa7e9a4b40164b4f0143c338aae2b2092c1f1d77d83b1c',
  '0x3a6c06e3d24b45f988e30021efbdfe273a5016d61dc1c614e48f5b04c1795db70ce19dd31faa20b64960a4e7a3331e156560592bbbec1fc07479d4c5ad56608c1c',
  '0x6b4290aa18abd8d5917023b74997e3fa834ecf9fd5997a1ba8026dc7d3753e066809177466a578c626a50d829b160d3db61a6a086da942943d011b9cf90f07f31c'
]




      // Submit unlock tx to source chain vault
      // const sourceProvider = getProvider(destination);

      const wallet = new ethers.Wallet(process.env.JUMBO_RELAYER_PK!);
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
        // customSignatures
        signatures
      );
      await tx.wait();

      console.log("✅ Unlocked original token on source chain");
    } catch (err) {
      console.error("❌ Failed to unlock token:", err);
    }
    
  });

  // const events = await contract?.queryFilter("Burned");

  // console.log(events);

}

export default listenToBurnEvents;
