const { ethers } = require("ethers");
const chains = require("../../config/chains.json");
const JumboBridgeABI = require("../abi/JumboBridge.json");
const BridgeVaultABI = require("../abi/BridgeVault.json");
const { getProvider } = require("./web3Providers");

async function listenToBurnEvents() {
  const provider = getProvider("jumbochain");
  const contract = new ethers.Contract(
    chains.jumbochain.contracts.jumboBridge,
    JumboBridgeABI,
    provider
  );

  contract.on("Burned", async (sender, wrappedToken, amount, destination, targetChainId, event) => {
    try {
      const nonce = event.args.nonce.toNumber(); // if emitted
      const burnTxHash = event.transactionHash;
      const originalToken = chains[destination].contracts.bridgeVaultTokenMapping[wrappedToken]; // mapping required

      const message = ethers.utils.solidityKeccak256(
        ["address", "address", "uint256", "uint256", "string", "address"],
        [originalToken, destination, amount, nonce, burnTxHash, chains[destination].contracts.bridgeVault]
      );

      const wallet = new ethers.Wallet(process.env.JUMBO_RELAYER_PK);
      const signature = await wallet.signMessage(ethers.utils.arrayify(message));

      // Submit unlock tx to source chain vault
      const sourceProvider = getProvider(destination);
      const signer = wallet.connect(sourceProvider);
      const vault = new ethers.Contract(
        chains[destination].contracts.bridgeVault,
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
      console.error("❌ Failed to unlock token:", err.message);
    }
  });
}

module.exports = { listenToBurnEvents };
