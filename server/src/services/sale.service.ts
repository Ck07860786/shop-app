import { prisma } from "../config/db";
import type { CreateSaleInput } from "../validators/sale.validator";

export class SaleError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.name = "SaleError";
    this.statusCode = statusCode;
  }
}

const toPaise = (value: string | number) => Math.round(Number(value) * 100);
const fromPaise = (paise: number) => (paise / 100).toFixed(2);

export const serializeSale = <
  T extends {
    subtotal: { toString(): string };
    discount: { toString(): string };
    totalAmount: { toString(): string };
    totalCost: { toString(): string };
    profit: { toString(): string };
    items: Array<{
      purchasePrice: { toString(): string };
      unitPrice: { toString(): string };
      lineTotal: { toString(): string };
      lineProfit: { toString(): string };
    }>;
  },
>(
  sale: T,
) => ({
  ...sale,
  subtotal: sale.subtotal.toString(),
  discount: sale.discount.toString(),
  totalAmount: sale.totalAmount.toString(),
  totalCost: sale.totalCost.toString(),
  profit: sale.profit.toString(),
  items: sale.items.map((item) => ({
    ...item,
    purchasePrice: item.purchasePrice.toString(),
    unitPrice: item.unitPrice.toString(),
    lineTotal: item.lineTotal.toString(),
    lineProfit: item.lineProfit.toString(),
  })),
});

export const createSale = async (userId: number, data: CreateSaleInput) => {
  const sale = await prisma.$transaction(async (tx) => {
    // Aggregate quantities per product to validate & decrement atomically
    const requestedByProduct = new Map<number, number>();
    for (const item of data.items) {
      requestedByProduct.set(
        item.productId,
        (requestedByProduct.get(item.productId) ?? 0) + item.quantity,
      );
    }

    const productIds = Array.from(requestedByProduct.keys());
    const products = await tx.product.findMany({
      where: {
        id: { in: productIds },
        createdById: userId,
      },
    });

    if (products.length !== productIds.length) {
      throw new SaleError("One or more selected products were not found", 404);
    }

    const productMap = new Map(products.map((p) => [p.id, p]));

    // Validate stock & atomically decrement inventory
    for (const [productId, totalQty] of requestedByProduct.entries()) {
      const product = productMap.get(productId)!;

      if (product.quantity < totalQty) {
        throw new SaleError(
          `Insufficient stock for "${product.name}". Available: ${product.quantity} ${product.unit}`,
          400,
        );
      }

      const updated = await tx.product.updateMany({
        where: {
          id: productId,
          createdById: userId,
          quantity: { gte: totalQty },
        },
        data: {
          quantity: { decrement: totalQty },
        },
      });

      if (updated.count === 0) {
        throw new SaleError(
          `Insufficient stock for "${product.name}".`,
          400,
        );
      }
    }

    // Compute line items, revenue, cost, and profit in paise
    let subtotalPaise = 0;
    let totalCostPaise = 0;

    const lineItems = data.items.map((item) => {
      const product = productMap.get(item.productId)!;
      const purchasePricePaise = toPaise(product.purchasePrice.toString());
      const unitPriceStr = item.unitPrice ?? product.sellingPrice.toString();
      const unitPricePaise = toPaise(unitPriceStr);

      const lineTotalPaise = unitPricePaise * item.quantity;
      const lineCostPaise = purchasePricePaise * item.quantity;
      const lineProfitPaise = lineTotalPaise - lineCostPaise;

      subtotalPaise += lineTotalPaise;
      totalCostPaise += lineCostPaise;

      return {
        productId: product.id,
        productName: product.name,
        unit: product.unit,
        quantity: item.quantity,
        purchasePrice: fromPaise(purchasePricePaise),
        unitPrice: fromPaise(unitPricePaise),
        lineTotal: fromPaise(lineTotalPaise),
        lineProfit: fromPaise(lineProfitPaise),
      };
    });

    const discountPaise = toPaise(data.discount ?? "0");
    if (discountPaise > subtotalPaise) {
      throw new SaleError("Discount cannot exceed invoice subtotal", 400);
    }

    const totalAmountPaise = subtotalPaise - discountPaise;
    const profitPaise = totalAmountPaise - totalCostPaise;

    const parsedDate = data.saleDate
      ? new Date(`${data.saleDate}T00:00:00.000Z`)
      : new Date();
    const dateSlug = parsedDate.toISOString().slice(0, 10).replace(/-/g, "");

    const lastSale = await tx.sale.findFirst({
      where: { createdById: userId },
      orderBy: { id: "desc" },
      select: { id: true },
    });
    const nextSeq = (lastSale?.id ?? 0) + 1;
    const invoiceNumber = `INV-${dateSlug}-${String(nextSeq).padStart(4, "0")}`;

    const createdSale = await tx.sale.create({
      data: {
        invoiceNumber,
        customerName: data.customerName,
        customerPhone: data.customerPhone || null,
        paymentMode: data.paymentMode,
        subtotal: fromPaise(subtotalPaise),
        discount: fromPaise(discountPaise),
        totalAmount: fromPaise(totalAmountPaise),
        totalCost: fromPaise(totalCostPaise),
        profit: fromPaise(profitPaise),
        notes: data.notes || null,
        saleDate: parsedDate,
        createdById: userId,
        items: {
          create: lineItems,
        },
      },
      include: {
        items: true,
      },
    });

    return createdSale;
  }, { maxWait: 15000, timeout: 20000 });

  return serializeSale(sale);
};

export const getSales = async (userId: number) => {
  const sales = await prisma.sale.findMany({
    where: {
      createdById: userId,
    },
    include: {
      items: true,
    },
    orderBy: [{ saleDate: "desc" }, { id: "desc" }],
  });

  return sales.map(serializeSale);
};

export const deleteSale = async (userId: number, saleId: number) => {
  return prisma.$transaction(async (tx) => {
    const sale = await tx.sale.findFirst({
      where: {
        id: saleId,
        createdById: userId,
      },
      include: {
        items: true,
      },
    });

    if (!sale) {
      return false;
    }

    // Restore stock for products that still exist
    for (const item of sale.items) {
      if (item.productId) {
        await tx.product.updateMany({
          where: {
            id: item.productId,
            createdById: userId,
          },
          data: {
            quantity: { increment: item.quantity },
          },
        });
      }
    }

    await tx.sale.delete({
      where: { id: saleId },
    });

    return true;
  }, { maxWait: 15000, timeout: 20000 });
};
