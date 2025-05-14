/*
  Warnings:

  - A unique constraint covering the columns `[userAddress,sourceChainId]` on the table `UserBridgeStats` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "UserBridgeStats_userAddress_key";

-- CreateIndex
CREATE UNIQUE INDEX "UserBridgeStats_userAddress_sourceChainId_key" ON "UserBridgeStats"("userAddress", "sourceChainId");
