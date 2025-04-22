import {ethers} from "ethers";
import rawChains from "../../src/config/chains.json";
import {abi as JumboBridgeABI} from "../../../hardhat/artifacts/contracts/bridge/JumboBridge.sol/JumboBridge.json";
import {abi as BridgeVaultABI} from "../../../hardhat/artifacts/contracts/bridge/BridgeVault.sol/BridgeVault.json";
import { getProvider } from "./web3Providers";

import { configDotenv } from "dotenv";
import { ChainConfig } from "../../types/types";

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
    try {
      const nonce = event.args.nonce.toNumber(); // if emitted
      const burnTxHash = event.transactionHash;
      const originalToken = chains[destination].contracts!.bridgeVaultTokenMapping[wrappedToken]; // mapping required

      // const message = ethers.solidityKeccak256(
      const message = ethers.solidityPackedKeccak256(
        ["address", "address", "uint256", "uint256", "string", "address"],
        [originalToken, destination, amount, nonce, burnTxHash, chains[destination].contracts!.bridgeVault]
      );

      const wallet = new ethers.Wallet(process.env.JUMBO_RELAYER_PK!);
      // const signature = await wallet.signMessage(ethers.arrayify(message));
      const signature = await wallet.signMessage(ethers.getBytes(message));

      // Submit unlock tx to source chain vault
      const sourceProvider = getProvider(destination);
      const signer = wallet.connect(sourceProvider);
      const vault = new ethers.Contract(
        chains[destination].contracts!.bridgeVault,
        BridgeVaultABI,
        signer
      );

      const tx = await vault.unlockToken(
        originalToken,
        destination,
        amount,
        nonce,
        burnTxHash,
        signature
      );
      await tx.wait();

      console.log("✅ Unlocked original token on source chain");
    } catch (err) {
      console.error("❌ Failed to unlock token:", err);
    }
  });
}

module.exports = { listenToBurnEvents };
