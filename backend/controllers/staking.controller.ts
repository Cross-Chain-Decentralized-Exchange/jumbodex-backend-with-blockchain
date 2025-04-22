// const stakingService = require("../services/stakingService.js");

// /**
//  * Stake LP tokens into Jumbo DEX staking contract.
//  * @route POST /staking/deposit
//  */
// exports.deposit = async (req, res) => {
//   try {
//     const { userAddress, lpToken, amount } = req.body;

//     const txHash = await stakingService.deposit({ userAddress, lpToken, amount });

//     res.status(200).json({ success: true, txHash });
//   } catch (err) {
//     console.error("Error in staking deposit:", err);
//     res.status(500).json({ success: false, error: err.message });
//   }
// };

// /**
//  * Withdraw staked LP tokens from Jumbo DEX staking contract.
//  * @route POST /staking/withdraw
//  */
// exports.withdraw = async (req, res) => {
//   try {
//     const { userAddress, lpToken, amount } = req.body;

//     const txHash = await stakingService.withdraw({ userAddress, lpToken, amount });

//     res.status(200).json({ success: true, txHash });
//   } catch (err) {
//     console.error("Error in staking withdraw:", err);
//     res.status(500).json({ success: false, error: err.message });
//   }
// };

// /**
//  * View staked balance and rewards for a user.
//  * @route GET /staking/balance/:userAddress
//  */
// exports.getStakingInfo = async (req, res) => {
//   try {
//     const userAddress = req.params.userAddress;

//     const data = await stakingService.getStakingInfo(userAddress);

//     res.status(200).json({ success: true, data });
//   } catch (err) {
//     console.error("Error in getStakingInfo:", err);
//     res.status(500).json({ success: false, error: err.message });
//   }
// };

