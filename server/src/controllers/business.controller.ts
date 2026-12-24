import type { Request, Response } from "express";
import { upsertBusinessSchema } from "../validators/business.validator";
import {
  getBusinessByUserId,
  upsertBusiness,
} from "../services/business.service";

export const getBusinessController = async (req: Request, res: Response) => {
  try {
    const userId = res.locals.auth?.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const business = await getBusinessByUserId(userId);

    return res.status(200).json({
      success: true,
      message: "Business details fetched successfully",
      data: {
        business,
      },
    });
  } catch (error) {
    console.error("Get business error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const upsertBusinessController = async (req: Request, res: Response) => {
  try {
    const userId = res.locals.auth?.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const validation = upsertBusinessSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: validation.error.issues[0]?.message || "Validation failed",
        errors: validation.error.issues,
      });
    }

    const business = await upsertBusiness(userId, validation.data);

    return res.status(200).json({
      success: true,
      message: "Business details saved successfully",
      data: {
        business,
      },
    });
  } catch (error) {
    console.error("Save business error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
