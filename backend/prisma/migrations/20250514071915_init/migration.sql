-- CreateTable
CREATE TABLE "UserBridgeStats" (
    "id" SERIAL NOT NULL,
    "userAddress" TEXT NOT NULL,
    "totalBridged" TEXT NOT NULL DEFAULT '0',
    "lastToken" TEXT,
    "sourceChainId" INTEGER,
    "destinationChainId" INTEGER,
    "lastNonce" INTEGER,
    "lastTxHash" TEXT,
    "lastUpdated" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastProcessedNonce" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserBridgeStats_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BlockTracker" (
    "id" SERIAL NOT NULL,
    "chainKey" TEXT NOT NULL,
    "lastBlock" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BlockTracker_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "UserBridgeStats_userAddress_key" ON "UserBridgeStats"("userAddress");

-- CreateIndex
CREATE UNIQUE INDEX "BlockTracker_chainKey_key" ON "BlockTracker"("chainKey");
