const { ethers } = require("ethers");
const StakingContractABI = require("../abi/StakingContract.json"); // ABI for LP staking reward contract
const chains = require("../../config/chains.json");

const provider = new ethers.providers.JsonRpcProvider(chains.jumbochain.rpc);

const stakingContract = new ethers.Contract(
  chains.jumbochain.contracts.staking,
  StakingContractABI,
  provider
);

/**
 * Get pending rewards for a user for a specific LP token.
 */
exports.getPendingRewards = async (userAddress, lpToken) => {
  try {
    const rewards = await stakingContract.pendingRewards(lpToken, userAddress);
    return {
      lpToken,
      user: userAddress,
      pending: ethers.utils.formatUnits(rewards, 18)
    };
  } catch (err) {
    console.error("❌ Error in getPendingRewards:", err);
    throw err;
  }
};

/**
 * Get full staking summary for a user (balance + pending rewards)
 */
exports.getRewardSummary = async (userAddress) => {
  try {
    // NOTE: This assumes the contract has a method like `getUserStakeInfo`
    const [lpTokens, stakes, rewards] = await stakingContract.getUserStakeInfo(userAddress);

    const summary = lpTokens.map((lp, i) => ({
      lpToken: lp,
      staked: ethers.utils.formatUnits(stakes[i], 18),
      pendingRewards: ethers.utils.formatUnits(rewards[i], 18)
    }));

    return {
      user: userAddress,
      summary
    };
  } catch (err) {
    console.error("❌ Error in getRewardSummary:", err);
    throw err;
  }
};

/**
 * Claim earned rewards (JNFTC / project tokens)
 */
exports.claimRewards = async (userPrivateKey) => {
  try {
    const signer = new ethers.Wallet(userPrivateKey, provider);
    const contractWithSigner = stakingContract.connect(signer);

    const tx = await contractWithSigner.claimAllRewards();
    await tx.wait();
    return tx.hash;
  } catch (err) {
    console.error("❌ Error in claimRewards:", err);
    throw err;
  }
};

