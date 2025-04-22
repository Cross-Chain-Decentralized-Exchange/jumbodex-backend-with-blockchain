import {abi as JumboBridgeABI} from "../../hardhat/artifacts/contracts/bridge/JumboBridge.sol/JumboBridge.json"; 
import chains from "../src/config/chains.json";
import UserBridgeStats from "../models/userBridgeStats.model";
import { configDotenv } from "dotenv";
import getContractInstance from "../src/utils/utilities/generateContractInstance";

configDotenv();



export const mintWrappedTokenService = async ({ originalToken, recipient, amount, sourceChainId, nonce }: {originalToken: `0x${string}`, recipient: `0x${string}`, amount: bigint, sourceChainId: number, nonce: number}) => {
  try {

  const contract = await getContractInstance(chains.jumbochain.contracts.jumboBridge, JumboBridgeABI);


    const tx = await contract!.mintWrappedToken(
      originalToken,
      recipient,
      amount,
      sourceChainId,
      nonce
    );
    console.log("✅ Mint Tx sent:", tx.hash);
    await tx.wait();
    return tx.hash;
  } catch (err) {
    console.error("❌ Error in mintWrappedToken:", err);
    throw err;
  }
};

export const burnWrappedTokenService = async ({ wrappedToken, amount, destination, targetChainId }: {wrappedToken: `0x${string}`, amount: bigint, destination: `0x${string}` , targetChainId: number}) => {
  try {

  const contract = await getContractInstance(chains.jumbochain.contracts.jumboBridge, JumboBridgeABI);

    const tx = await contract!.burnWrappedToken(
      wrappedToken,
      amount,
      destination,
      targetChainId
    );
    console.log("🔥 Burn Tx sent:", tx.hash);
    await tx.wait();
    return tx.hash;
  } catch (err) {
    console.error("❌ Error in burnWrappedToken:", err);
    throw err;
  }
};


export const getBridgeStatusService = async (nonce: number): Promise<{nonce:number, status:string, updatedAt: string}> => {
  try {
    // Placeholder: Replace with DB lookup or actual status query if needed
    return {
      nonce,
      status: "processed",
      updatedAt: new Date().toISOString()
    };
  } catch (err) {
    console.error("❌ Error in getBridgeStatus:", err);
    throw err;
  }
};


export const handleTokenLockedEvent = async ({
  token,
  sender,
  recipient,
  amount,
  nonce,
  sourceChainId,
  destinationChainId
}: {token: `0x${string}`, sender: `0x${string}`, recipient: `0x${string}`, amount: bigint, nonce: number, sourceChainId: number, destinationChainId: number}): Promise<void> => {
  try {
    const existing = await UserBridgeStats.findOne({ userAddress: recipient });

    if (existing && existing.lastProcessedNonce >= nonce) {
      console.warn(`⚠️ Nonce ${nonce} already processed for ${recipient}`);
      return;
    }

    // Mint wrapped token
    const txHash = await mintWrappedTokenService({
      originalToken: token,
      recipient,
      amount,
      sourceChainId,
      nonce
    });

    // Update bridge stats in MongoDB
    await UserBridgeStats.findOneAndUpdate(
      { userAddress: recipient },
      {
        $set: {
          userAddress: recipient,
          lastProcessedNonce: nonce,
          lastToken: token,
          sourceChainId,
          destinationChainId,
          lastTxHash: txHash,
          lastUpdated: new Date()
        }
      },
      { upsert: true }
    );

    console.log(`📝 Nonce ${nonce} recorded for user ${recipient}`);
    return txHash;
  } catch (err) {
    console.error(`❌ Failed to handleTokenLockedEvent for nonce ${nonce}: ${err}`);
  }
};
