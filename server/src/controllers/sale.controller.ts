import type { Request, Response } from "express";
import { createSaleSchema } from "../validators/sale.validator";
import {
  createSale,
  deleteSale,
  getSales,
  SaleError,
} from "../services/sale.service";

export const createSaleController = async (req: Request, res: Response) => {
  try {
    const userId = res.locals.auth?.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const validation = createSaleSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: validation.error.issues[0]?.message || "Validation failed",
        errors: validation.error.issues,
      });
    }

    const sale = await createSale(userId, validation.data);

    return res.status(201).json({
      success: true,
      message: "Invoice created successfully",
      data: {
        sale,
      },
    });
  } catch (error) {
    if (error instanceof SaleError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Create sale error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getSalesController = async (req: Request, res: Response) => {
  try {
    const userId = res.locals.auth?.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const sales = await getSales(userId);

    return res.status(200).json({
      success: true,
      message: "Sales fetched successfully",
      data: {
        sales,
      },
    });
  } catch (error) {
    console.error("Get sales error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const deleteSaleController = async (req: Request, res: Response) => {
  try {
    const userId = res.locals.auth?.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const saleId = Number(req.params.id);
    if (!Number.isInteger(saleId) || saleId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid invoice ID",
      });
    }

    const deleted = await deleteSale(userId, saleId);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Invoice deleted and stock restored",
    });
  } catch (error) {
    console.error("Delete sale error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
