import { prisma } from "../config/db";
import type {
  CreateProductInput,
  UpdateProductInput,
} from "../validators/product.validator";

export const createProduct = async (
  userId: number,
  data: CreateProductInput,
) => {
  const product = await prisma.product.create({
    data: {
      name: data.name,
      sku: data.sku,
      description: data.description,
      category: data.category,

      purchasePrice: data.purchasePrice,
      sellingPrice: data.sellingPrice,

      quantity: data.quantity,
      lowStockThreshold: data.lowStockThreshold,

      unit: data.unit,
      createdById: userId,
    },
  });

  return product;
};

export const getProducts = async (userId: number) => {
  const products = await prisma.product.findMany({
    where: {
      createdById: userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return products;
};

export const updateProduct = async (
  productId: number,
  userId: number,
  data: UpdateProductInput,
) => {
  const existingProduct = await prisma.product.findFirst({
    where: {
      id: productId,
      createdById: userId,
    },
  });

  if (!existingProduct) {
    return null;
  }

  const updateProduct = await prisma.product.update({
    where: {
      id: productId,
    },
    data: {
      ...data,
    },
  });

  return {
    ...updateProduct,
  };
};

export const deleteProduct = async (userId: number, productId: number) => {
  const result = await prisma.product.deleteMany({
    where: {
      id: productId,
      createdById: userId,
    },
  });

  return result.count > 0;
};
