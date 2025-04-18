const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("🛠️ Deploying contracts with:", deployer.address);

  // Deploy JumboBridge
  const JumboBridge = await hre.ethers.getContractFactory("JumboBridge");
  const jumboBridge = await JumboBridge.deploy();
  await jumboBridge.deployed();
  console.log("✅ JumboBridge deployed at:", jumboBridge.address);

  // Register some wrapped tokens (example: ETH and USDC)
  const tokensToWrap = [
    { originalToken: "0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee", name: "Wrapped ETH", symbol: "wETH" },
    { originalToken: "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", name: "Wrapped USDC", symbol: "wUSDC" }
  ];

  for (const token of tokensToWrap) {
    const tx = await jumboBridge.registerWrappedToken(token.originalToken, token.name, token.symbol);
    await tx.wait();
    const wrappedAddress = await jumboBridge.originalToWrapped(token.originalToken);
    console.log(`🔗 Registered ${token.symbol} at: ${wrappedAddress}`);
  }

  // Add a test relayer (same deployer for now)
  const relayerTx = await jumboBridge.setRelayer(deployer.address, true);
  await relayerTx.wait();
  console.log("🔐 Relayer added:", deployer.address);
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error("❌ Deployment error:", error);
    process.exit(1);
  });

