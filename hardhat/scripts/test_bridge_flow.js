const hre = require("hardhat");

async function main() {
  const [user, relayer] = await hre.ethers.getSigners();

  console.log("🧪 Simulating Bridge Flow...");
  console.log("👤 User Address:", user.address);
  console.log("🤖 Relayer Address:", relayer.address);

  // Deploy mock ERC20 token (e.g., USDC)
  const ERC20Mock = await hre.ethers.getContractFactory("ERC20");
  const token = await ERC20Mock.deploy("Mock USDC", "mUSDC");
  await token.deployed();
  console.log("🪙 Mock Token deployed at:", token.address);

  // Mint tokens to user
  const mintTx = await token.mint(user.address, hre.ethers.utils.parseUnits("1000", 18));
  await mintTx.wait();
  console.log("💸 Minted 1000 mUSDC to user");

  // Deploy BridgeVault (source chain)
  const sourceChainId = 137; // Polygon
  const destinationChainId = 1337; // JumboChain
  const BridgeVault = await hre.ethers.getContractFactory("BridgeVault");
  const vault = await BridgeVault.deploy(sourceChainId, destinationChainId);
  await vault.deployed();
  console.log("🔐 BridgeVault deployed at:", vault.address);

  // Whitelist token
  await vault.addSupportedToken(token.address);
  console.log("✅ Token whitelisted in BridgeVault");

  // Approve and lock tokens
  const amountToLock = hre.ethers.utils.parseUnits("250", 18);
  await token.connect(user).approve(vault.address, amountToLock);
  const lockTx = await vault.connect(user).lockToken(token.address, amountToLock, user.address);
  const receipt = await lockTx.wait();
  const lockEvent = receipt.events.find(e => e.event === "TokenLocked");
  const nonce = lockEvent.args.nonce;
  console.log(`🔒 Locked ${amountToLock.toString()} tokens | Nonce: ${nonce.toString()}`);

  // Simulate backend/relayer minting on JumboChain
  const JumboBridge = await hre.ethers.getContractFactory("JumboBridge");
  const bridge = await JumboBridge.deploy();
  await bridge.deployed();
  console.log("🚀 JumboBridge deployed at:", bridge.address);

  // Register wrapped token
  await bridge.registerWrappedToken(token.address, "Wrapped mUSDC", "wmUSDC");
  const wrappedTokenAddress = await bridge.originalToWrapped(token.address);
  console.log("🔗 Wrapped token address:", wrappedTokenAddress);

  // Set relayer
  await bridge.setRelayer(relayer.address, true);

  // Mint wrapped tokens
  const mintTx = await bridge.connect(relayer).mintWrappedToken(
    token.address,
    user.address,
    amountToLock,
    sourceChainId,
    nonce
  );
  await mintTx.wait();
  console.log("🪄 Minted wrapped tokens on JumboChain");

  // Burn wrapped tokens for withdrawal
  const WrappedERC20 = await hre.ethers.getContractFactory("WrappedERC20");
  const wrapped = WrappedERC20.attach(wrappedTokenAddress);
  await wrapped.connect(user).approve(bridge.address, amountToLock);
  const burnTx = await bridge.connect(user).burnWrappedToken(wrappedTokenAddress, amountToLock, user.address, sourceChainId);
  await burnTx.wait();
  console.log("🔥 Burned wrapped tokens for withdrawal");

  console.log("✅ Bridge flow simulation complete!");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("❌ Bridge simulation failed:", err);
    process.exit(1);
  });

