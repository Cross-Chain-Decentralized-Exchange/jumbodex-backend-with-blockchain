const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("🪙 WrappedERC20 Token", function () {
  let WrappedERC20, wrapped;
  let bridge, other, recipient;

  const tokenName = "Wrapped USDC";
  const tokenSymbol = "wUSDC";

  const mintAmount = ethers.utils.parseUnits("100", 18);

  beforeEach(async () => {
    [bridge, other, recipient] = await ethers.getSigners();

    WrappedERC20 = await ethers.getContractFactory("WrappedERC20");
    wrapped = await WrappedERC20.deploy(tokenName, tokenSymbol, bridge.address);
    await wrapped.deployed();
  });

  it("✅ should initialize with correct metadata and bridge address", async () => {
    expect(await wrapped.name()).to.equal(tokenName);
    expect(await wrapped.symbol()).to.equal(tokenSymbol);
    expect(await wrapped.bridge()).to.equal(bridge.address);
  });

  it("🔐 should allow only bridge to mint tokens", async () => {
    await wrapped.connect(bridge).mint(recipient.address, mintAmount);
    expect(await wrapped.balanceOf(recipient.address)).to.equal(mintAmount);
  });

  it("❌ should reject minting by non-bridge", async () => {
    await expect(
      wrapped.connect(other).mint(recipient.address, mintAmount)
    ).to.be.revertedWith("WrappedERC20: caller is not the bridge");
  });

  it("🔥 should allow only bridge to burn tokens", async () => {
    await wrapped.connect(bridge).mint(recipient.address, mintAmount);
    await wrapped.connect(bridge).burn(recipient.address, mintAmount);
    expect(await wrapped.balanceOf(recipient.address)).to.equal(0);
  });

  it("❌ should reject burning by non-bridge", async () => {
    await wrapped.connect(bridge).mint(recipient.address, mintAmount);
    await expect(
      wrapped.connect(other).burn(recipient.address, mintAmount)
    ).to.be.revertedWith("WrappedERC20: caller is not the bridge");
  });

  it("📈 should emit Minted and Burned events correctly", async () => {
    await expect(wrapped.connect(bridge).mint(recipient.address, mintAmount))
      .to.emit(wrapped, "Minted")
      .withArgs(recipient.address, mintAmount);

    await expect(wrapped.connect(bridge).burn(recipient.address, mintAmount))
      .to.emit(wrapped, "Burned")
      .withArgs(recipient.address, mintAmount);
  });
});

