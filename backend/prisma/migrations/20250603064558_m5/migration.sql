-- CreateEnum
CREATE TYPE "TransactionStatus" AS ENUM ('submitted', 'pending', 'success');

-- CreateTable
CREATE TABLE "TransactionTracker" (
    "id" SERIAL NOT NULL,
    "tranasctionHash" TEXT NOT NULL,
    "nonce" INTEGER NOT NULL,
    "amount" INTEGER NOT NULL,
    "status" "TransactionStatus" NOT NULL DEFAULT 'submitted',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TransactionTracker_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TransactionTracker_tranasctionHash_key" ON "TransactionTracker"("tranasctionHash");
