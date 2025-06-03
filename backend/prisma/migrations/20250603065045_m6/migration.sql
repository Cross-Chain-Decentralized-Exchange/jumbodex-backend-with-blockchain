/*
  Warnings:

  - You are about to drop the column `tranasctionHash` on the `TransactionTracker` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[transactionHash]` on the table `TransactionTracker` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `transactionHash` to the `TransactionTracker` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "TransactionTracker_tranasctionHash_key";

-- AlterTable
ALTER TABLE "TransactionTracker" DROP COLUMN "tranasctionHash",
ADD COLUMN     "transactionHash" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "TransactionTracker_transactionHash_key" ON "TransactionTracker"("transactionHash");
