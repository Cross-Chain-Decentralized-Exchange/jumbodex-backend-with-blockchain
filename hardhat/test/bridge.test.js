const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("🔗 Cross-Chain Bridge Flow", function () {
  let deployer, user, relayer;
  let token, wrapped, vault, bridge;

  const sourceChainId = 137;     // Polygon
  const destinationChainId = 1337; // JumboChain

  const amountToBridge = ethers.utils.parseUnits("100", 18);

  beforeEach(async () => {
    [deployer, user, relayer] = await ethers.getSigners();

    // Deploy mock ERC20 token on source chain
    const ERC20 = await ethers.getContractFactory("ERC20");
    token = await ERC20.deploy("Mock USDC", "mUSDC");
    await token.deployed();

    // Mint to user
    await token.mint(user.address, ethers.utils.parseUnits("1000", 18));

    // Deploy BridgeVault
    const BridgeVault = await ethers.getContractFactory("BridgeVault");
    vault = await BridgeVault.deploy(sourceChainId, destinationChainId);
    await vault.deployed();

    // Whitelist token
    await vault.addSupportedToken(token.address);

    // Deploy JumboBridge
    const JumboBridge = await ethers.getContractFactory("JumboBridge");
    bridge = await JumboBridge.deploy();
    await bridge.deployed();

    // Register wrapped token
    await bridge.registerWrappedToken(token.address, "Wrapped mUSDC", "wmUSDC");
    const wrappedAddress = await bridge.originalToWrapped(token.address);

    // Attach wrapped token instance
    const WrappedERC20 = await ethers.getContractFactory("WrappedERC20");
    wrapped = WrappedERC20.attach(wrappedAddress);

    // Set relayer
    await bridge.setRelayer(relayer.address, true);
  });

  it("🔒 should lock tokens in BridgeVault", async () => {
    await token.connect(user).approve(vault.address, amountToBridge);
    const tx = await vault.connect(user).lockToken(token.address, amountToBridge, user.address);
    const receipt = await tx.wait();

    const event = receipt.events.find(e => e.event === "TokenLocked");
    expect(event.args.amount.toString()).to.equal(amountToBridge.toString());
    expect(event.args.sender).to.equal(user.address);
  });

  it("🪄 should mint wrapped tokens on JumboBridge", async () => {
    await token.connect(user).approve(vault.address, amountToBridge);
    const tx = await vault.connect(user).lockToken(token.address, amountToBridge, user.address);
    const receipt = await tx.wait();

    const { nonce } = receipt.events.find(e => e.event === "TokenLocked").args;

    // Mint on JumboChain
    await bridge.connect(relayer).mintWrappedToken(
      token.address,
      user.address,
      amountToBridge,
      sourceChainId,
      nonce
    );

    const balance = await wrapped.balanceOf(user.address);
    expect(balance.toString()).to.equal(amountToBridge.toString());
  });

  it("🔥 should burn wrapped tokens for withdrawal", async () => {
    // Full flow: Lock -> Mint -> Burn
    await token.connect(user).approve(vault.address, amountToBridge);
    const tx = await vault.connect(user).lockToken(token.address, amountToBridge, user.address);
    const receipt = await tx.wait();
    const { nonce } = receipt.events.find(e => e.event === "TokenLocked").args;

    await bridge.connect(relayer).mintWrappedToken(
      token.address,
      user.address,
      amountToBridge,
      sourceChainId,
      nonce
    );

    await wrapped.connect(user).approve(bridge.address, amountToBridge);

    const burnTx = await bridge.connect(user).burnWrappedToken(
      wrapped.address,
      amountToBridge,
      user.address,
      sourceChainId
    );
    const burnReceipt = await burnTx.wait();

    const event = burnReceipt.events.find(e => e.event === "Burned");
    expect(event.args.amount.toString()).to.equal(amountToBridge.toString());
    expect(await wrapped.balanceOf(user.address)).to.equal(0);
  });
});

