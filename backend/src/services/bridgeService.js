const { ethers } = require("ethers");
const JumboBridgeABI = require("../abi/JumboBridge.json"); // ABI of deployed JumboBridge
const chains = require("../../config/chains.json"); // chain configs (RPC, contract addresses)

const provider = new ethers.providers.JsonRpcProvider(chains.jumbochain.rpc);
const bridgeContract = new ethers.Contract(
  chains.jumbochain.contracts.jumboBridge,
  JumboBridgeABI,
  provider
);

// Use environment-secured signer
const signer = new ethers.Wallet(process.env.JUMBO_RELAYER_PK, provider);
const bridgeWithSigner = bridgeContract.connect(signer);

exports.mintWrappedToken = async ({ originalToken, recipient, amount, sourceChainId, nonce }) => {
  try {
    const tx = await bridgeWithSigner.mintWrappedToken(
      originalToken,
      recipient,
      amount,
      sourceChainId,
      nonce
    );
    console.log("✅ Mint Tx sent:", tx.hash);
    await tx.wait();
    return tx.hash;
  } catch (err) {
    console.error("❌ Error in mintWrappedToken:", err);
    throw err;
  }
};

exports.burnWrappedToken = async ({ wrappedToken, amount, destination, targetChainId }) => {
  try {
    const tx = await bridgeWithSigner.burnWrappedToken(
      wrappedToken,
      amount,
      destination,
      targetChainId
    );
    console.log("🔥 Burn Tx sent:", tx.hash);
    await tx.wait();
    return tx.hash;
  } catch (err) {
    console.error("❌ Error in burnWrappedToken:", err);
    throw err;
  }
};

exports.getBridgeStatus = async (nonce) => {
  try {
    // Placeholder: you can replace with DB or contract-based nonce state tracking
    return {
      nonce,
      status: "processed",
      updatedAt: new Date().toISOString()
    };
  } catch (err) {
    console.error("❌ Error in getBridgeStatus:", err);
    throw err;
  }
};

