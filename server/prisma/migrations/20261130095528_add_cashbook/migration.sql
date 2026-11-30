-- CreateEnum
CREATE TYPE "CashbookType" AS ENUM ('CREDIT', 'DEBIT');

-- CreateEnum
CREATE TYPE "PaymentMode" AS ENUM ('CASH', 'BANK', 'UPI', 'CARD');

-- CreateTable
CREATE TABLE "CashbookEntry" (
    "id" SERIAL NOT NULL,
    "type" "CashbookType" NOT NULL,
    "amount" DECIMAL(12,2) NOT NULL,
    "category" TEXT NOT NULL,
    "paymentMode" "PaymentMode" NOT NULL DEFAULT 'CASH',
    "description" TEXT NOT NULL,
    "referenceNumber" TEXT,
    "transactionDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdById" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CashbookEntry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "CashbookEntry_createdById_transactionDate_idx" ON "CashbookEntry"("createdById", "transactionDate");

-- CreateIndex
CREATE INDEX "CashbookEntry_createdById_type_transactionDate_idx" ON "CashbookEntry"("createdById", "type", "transactionDate");

-- AddForeignKey
ALTER TABLE "CashbookEntry" ADD CONSTRAINT "CashbookEntry_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
