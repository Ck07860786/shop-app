import { prisma } from "../config/db";
import type { CreateCashbookInput,UpdateCashbookInput } from "../validators/cashbook.validator";

export const createCashbookEntry = async (
  userId: number,
  data: CreateCashbookInput,
) => {
  const entry = await prisma.cashbookEntry.create({
    data: {
      type: data.type,
      amount: data.amount,
      category: data.category,
      paymentMode: data.paymentMode,
      description: data.description ?? "",
      transactionDate: data.transactionDate
        ? new Date(`${data.transactionDate}T00:00:00.000Z`)
        : undefined,
      createdById: userId,
    },
  });

  return entry;
};

export const getCashbookEntries = async (userId: number) => {
  const entries = await prisma.cashbookEntry.findMany({
    where: {
      createdById: userId,
    },
    orderBy: {
      transactionDate: "desc",
    },
  });

  return entries;
};

export const updateCashbookEntry = async(
    userId :number,
    entryId: number,
       data: UpdateCashbookInput
    
)=>{
    const existingEntry = await prisma.cashbookEntry.findFirst({
    where: {
      id: entryId,
      createdById: userId,
    },
  });

  if (!existingEntry) {
    return null;
  }

   const updatedEntry = await prisma.cashbookEntry.update({
    where: {
      id: entryId,
    },
    data: {
      ...(data.type !== undefined && { type: data.type }),
      ...(data.amount !== undefined && { amount: data.amount }),
      ...(data.category !== undefined && { category: data.category }),
      ...(data.paymentMode !== undefined && {
        paymentMode: data.paymentMode,
      }),
      ...(data.description !== undefined && {
        description: data.description,
      }),
      ...(data.transactionDate !== undefined && {
        transactionDate: new Date(
          `${data.transactionDate}T00:00:00.000Z`
        ),
      }),
    },
  });

  return updatedEntry;
}


export const deleteCashbookEntry = async (
  userId: number,
  entryId: number
) => {
  const result = await prisma.cashbookEntry.deleteMany({
    where: {
      id: entryId,
      createdById: userId,
    },
  });

  return result.count > 0;
};
