import {ethers} from "ethers";
const StakingContractABI = require("../abi/StakingContract.json"); // ABI for LP staking reward contract
import {} from "../../../hardhat/artifacts/contracts/"
import chains from "../src/config/chains.json";

const provider = new ethers.JsonRpcProvider(chains.jumbochain.rpc);

const stakingContract = new ethers.Contract(
  chains.jumbochain.contracts.staking,
  StakingContractABI,
  provider
);

/**
 * Get pending rewards for a user for a specific LP token.
 */
export const getPendingRewards = async (userAddress: `0x${string}`, lpToken: `0x${string}`): Promise<{lpToken: `0x${string}`, user:`0x${string}`, pending: string} | void> => {
  try {
    const rewards = await stakingContract.pendingRewards(lpToken, userAddress);
    return {
      lpToken,
      user: userAddress,
      pending: ethers.formatUnits(rewards, 18)
    };
  } catch (err) {
    console.error("❌ Error in getPendingRewards:", err);
  }
};

/**
 * Get full staking summary for a user (balance + pending rewards)
 */
export const getRewardSummary = async (userAddress: `0x${string}`): Promise<{user: `0x${string}`, summary: string} | void> => {
  try {
    // NOTE: This assumes the contract has a method like `getUserStakeInfo`
    const [lpTokens, stakes, rewards] = await stakingContract.getUserStakeInfo(userAddress);

    const summary = lpTokens.map((lp: `0x${string}`, index: number) => ({
      lpToken: lp,
      staked: ethers.formatUnits(stakes[index], 18),
      pendingRewards: ethers.formatUnits(rewards[index], 18)
    }));

    return {
      user: userAddress,
      summary
    };
  } catch (err) {
    console.error("❌ Error in getRewardSummary:", err);

  }
};

/**
 * Claim earned rewards (JNFTC / project tokens)
 */
export const claimRewards = async (userPrivateKey: string): Promise<void> => {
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

