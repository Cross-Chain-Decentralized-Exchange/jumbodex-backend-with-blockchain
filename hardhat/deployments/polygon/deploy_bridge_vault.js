const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("🔐 Deployer address:", deployer.address);

  const sourceChainId = 137;         // Polygon Mainnet (use 80001 for Mumbai testnet)
  const destinationChainId = 1337;   // JumboChain custom ID (update as needed)

  // Deploy BridgeVault
  const BridgeVault = await hre.ethers.getContractFactory("BridgeVault");
  const vault = await BridgeVault.deploy(sourceChainId, destinationChainId);
  await vault.deployed();

  console.log("✅ BridgeVault deployed at:", vault.address);

  // Whitelist supported tokens (e.g., USDC, MATIC)
  const supportedTokens = [
    "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174", // USDC on Polygon (stablecoin, 6 decimals)
    "0x0000000000000000000000000000000000001010"  // Native MATIC token placeholder (for wrapped version)
  ];

  for (const token of supportedTokens) {
    const tx = await vault.addSupportedToken(token);
    await tx.wait();
    console.log(`🧾 Supported token added: ${token}`);
  }

  console.log("🎯 Chain IDs → Source (Polygon):", sourceChainId, "| Destination (Jumbo):", destinationChainId);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("❌ Deployment failed:", err);
    process.exit(1);
  });

