import BlockTracker from "../model/blockTracker.model"; // Mongoose schema
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function getLastBlock(chainKey: string): Promise<number | null> {

  // console.log(process.env.POSTGRESS_CONNECTION_URL)

//   const entry = await BlockTracker.findOne({ chainKey });
    const entry = await prisma.blockTracker.findFirst({

        where:{

            chainKey
        }

    })
  return entry?.lastBlock || null;
}

// export async function updateLastBlock(chainKey: string, blockNumber: number): Promise<void> {
//   await BlockTracker.findOneAndUpdate(
//     { chainKey },
//     { $set: { lastBlock: blockNumber } },
//     { upsert: true }
//   );
// }


export async function updateLastBlock(chainKey: string, blockNumber: number): Promise<void> {
    await prisma.blockTracker.upsert({
      where: { chainKey }, // Find the BlockTracker by chainKey
      update: { lastBlock: blockNumber }, // Update the lastBlock field if the record exists
      create: { chainKey, lastBlock: blockNumber }, // Create a new BlockTracker if no record exists
    });
  }