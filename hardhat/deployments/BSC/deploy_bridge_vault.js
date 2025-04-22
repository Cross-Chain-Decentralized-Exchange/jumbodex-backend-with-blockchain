const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("🔐 Deployer address:", deployer.address);

  const sourceChainId = 56; // BSC Mainnet (use 97 for BSC Testnet)
  const destinationChainId = 1337; // Example: JumboChain ID (custom chain ID)

  // Deploy BridgeVault
  const BridgeVault = await hre.ethers.getContractFactory("BridgeVault");
  const vault = await BridgeVault.deploy(sourceChainId, destinationChainId);
  await vault.deployed();

  console.log("✅ BridgeVault deployed at:", vault.address);

  // Whitelist supported tokens (e.g., USDT, BUSD, etc.)
  const supportedTokens = [
    "0x55d398326f99059fF775485246999027B3197955", // USDT on BSC
    "0xe9e7cea3dedca5984780bafc599bd69add087d56"  // BUSD on BSC
  ];

  for (const token of supportedTokens) {
    const tx = await vault.addSupportedToken(token);
    await tx.wait();
    console.log(`🧾 Supported token added: ${token}`);
  }

  console.log("🎯 Chain IDs → Source:", sourceChainId, "| Destination:", destinationChainId);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("❌ Deployment failed:", err);
    process.exit(1);
  });

