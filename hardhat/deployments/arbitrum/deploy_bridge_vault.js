const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("🔐 Deployer address:", deployer.address);

  const sourceChainId = 42161;       // Arbitrum One Mainnet (use 421613 for Arbitrum Goerli)
  const destinationChainId = 1337;   // JumboChain's custom ID (replace with actual if needed)

  // Deploy BridgeVault
  const BridgeVault = await hre.ethers.getContractFactory("BridgeVault");
  const vault = await BridgeVault.deploy(sourceChainId, destinationChainId);
  await vault.deployed();

  console.log("✅ BridgeVault deployed at:", vault.address);

  // Whitelist supported tokens (e.g., USDC, WETH)
  const supportedTokens = [
    "0xff970a61a04b1ca14834a43f5de4533ebddb5cc8", // USDC on Arbitrum
    "0x82af49447d8a07e3bd95bd0d56f35241523fbab1"  // WETH on Arbitrum
  ];

  for (const token of supportedTokens) {
    const tx = await vault.addSupportedToken(token);
    await tx.wait();
    console.log(`🧾 Supported token added: ${token}`);
  }

  console.log("🎯 Chain IDs → Source (Arbitrum):", sourceChainId, "| Destination (Jumbo):", destinationChainId);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("❌ Deployment failed:", err);
    process.exit(1);
  });

