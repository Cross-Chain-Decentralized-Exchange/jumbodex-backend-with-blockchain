import {abi as JumboBridgeABI} from "../src/utils/ABIs/jumboBridge.json"; 
import chains from "../src/config/chains.json";
import UserBridgeStats from "../model/userBridgeStats.model";
import { configDotenv } from "dotenv";
import getContractInstance from "../src/utils/utilities/generateContractInstance";
import { ethers } from "ethers";
import {PrismaClient} from "@prisma/client";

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

export const burnWrappedTokenService = async ({ wrappedToken, amount, destination, targetChainId }: {wrappedToken: `0x${string}`, amount: string, destination: `0x${string}` , targetChainId: number}) => {
  try {

    console.log(wrappedToken, amount, destination, targetChainId , "from bridge service line 37")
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


// export const handleTokenLockedEvent = async ({
//   token,
//   sender,
//   recipient,
//   amount,
//   nonce,
//   sourceChainId,
//   destinationChainId
// }: {token: `0x${string}`, sender: `0x${string}`, recipient: `0x${string}`, amount: bigint, nonce: number, sourceChainId: number, destinationChainId: number}): Promise<void> => {
//   try {
//     const existing = await UserBridgeStats.findOne({ userAddress: recipient });

//     if (existing && existing.lastProcessedNonce >= nonce) {
//       console.warn(`⚠️ Nonce ${nonce} already processed for ${recipient}`);
//       return;
//     }

//     // Mint wrapped token
//     const txHash = await mintWrappedTokenService({
//       originalToken: token,
//       recipient,
//       amount,
//       sourceChainId,
//       nonce
//     });

//     // Update bridge stats in MongoDB
//     await UserBridgeStats.findOneAndUpdate(
//       { userAddress: recipient },
//       {
//         $set: {
//           userAddress: recipient,
//           lastProcessedNonce: nonce,
//           lastToken: token,
//           sourceChainId,
//           destinationChainId,
//           lastTxHash: txHash,
//           lastUpdated: new Date()
//         }
//       },
//       { upsert: true, new: true }
//     );

//     console.log(`📝 Nonce ${nonce} recorded for user ${recipient}`);

//     return txHash;
//   } catch (err) {
//     console.error(`❌ Failed to handleTokenLockedEvent for nonce ${nonce}: ${err}`);
//   }
// };


export const handleTokenLockedEvent = async ({
  token,
  sender,
  recipient,
  amount,
  nonce,
  sourceChainId,
  destinationChainId
}: {
  token: `0x${string}`,
  sender: `0x${string}`,
  recipient: `0x${string}`,
  amount: bigint,
  nonce: number,
  sourceChainId: number,
  destinationChainId: number
}): Promise<void> => {
  try {
    console.log(`⏳ Handling TokenLocked event: nonce=${nonce}, recipient=${recipient}`);

    const provider = new ethers.JsonRpcProvider(chains.jumbochain.rpc);

    const bridgeContract = new ethers.Contract(
      chains.jumbochain.contracts.jumboBridge,
      JumboBridgeABI,
      provider
);


    // const existing = await UserBridgeStats.findOne({ userAddress: recipient });

    const prisma = new PrismaClient();

    // const existing = await prisma.userBridgeStats.findFirst({
    const existing = await prisma.userBridgeStats.findUnique({
      where: {
        userAddress_sourceChainId: {

          userAddress: recipient,
          sourceChainId: sourceChainId

        }
      },
    });

    if (existing && existing.lastProcessedNonce >= nonce) {
      console.warn(`⚠️ Already processed in DB: nonce ${nonce} for ${recipient}`);
      return;
    }


    const nonceProcessed = await bridgeContract.processedNonces(sourceChainId, nonce);
    if (nonceProcessed) {
      console.warn(`⚠️ Already processed on-chain: nonce ${nonce} for ${recipient}`);
      return;
    }

    // 3. Try Mint
    let txHash: string | null = null;
    try {
      txHash = await mintWrappedTokenService({
        originalToken: token,
        recipient,
        amount,
        sourceChainId,
        nonce
      });
    } catch (err: any) {
      console.error(`❗ Initial mintWrappedToken attempt failed for nonce ${nonce}:`, err?.reason || err?.message);

      // 4. Retry ONCE if mint failed (safe backoff)
      await delay(3000);

      const alreadyProcessedAfterFailure = await bridgeContract.processedNonces(sourceChainId, nonce);
      if (!alreadyProcessedAfterFailure) {
        console.log(`🔁 Retrying mintWrappedToken for nonce ${nonce}...`);
        txHash = await mintWrappedTokenService({
          originalToken: token,
          recipient,
          amount,
          sourceChainId,
          nonce
        });
      } else {
        console.warn(`⚠️ After failure, nonce ${nonce} already processed. No retry needed.`);
        return;
      }
    }

    if (!txHash) {
      throw new Error(`Mint failed completely for nonce ${nonce}`);
    }

    // 5. Update MongoDB
    // await UserBridgeStats.findOneAndUpdate(
    //   { userAddress: recipient },
    //   {
    //     $set: {
    //       userAddress: recipient,
    //       lastProcessedNonce: nonce,
    //       lastToken: token,
    //       sourceChainId,
    //       destinationChainId,
    //       lastTxHash: txHash,
    //       lastUpdated: new Date()
    //     }
    //   },
    //   { upsert: true }
    // );

    await prisma.userBridgeStats.upsert({
      where: {
        userAddress_sourceChainId: {

          userAddress: recipient,
          sourceChainId: sourceChainId

        }
      },
      update: {
        lastProcessedNonce: nonce,
        lastToken: token,
        sourceChainId,
        destinationChainId,
        lastTxHash: txHash,
        lastUpdated: new Date(),
      },
      create: {
        userAddress: recipient,
        lastProcessedNonce: nonce,
        lastToken: token,
        sourceChainId,
        destinationChainId,
        lastTxHash: txHash,
        lastUpdated: new Date(),
      },
    });
    

    console.log(`✅ Successfully handled TokenLocked: nonce=${nonce}, tx=${txHash}`);

  } catch (err) {
    console.error(`❌ Fatal error in handleTokenLockedEvent for nonce ${nonce}:`, err);
  }
};

// Helper
function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
