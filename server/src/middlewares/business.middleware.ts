import type { NextFunction, Request, Response } from "express";
import { prisma } from "../config/db";

export const requireBusiness = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = res.locals.auth?.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login first.",
      });
    }

    const business = await prisma.business.findUnique({
      where: { userId },
      select: { id: true },
    });

    if (!business) {
      return res.status(403).json({
        success: false,
        code: "BUSINESS_SETUP_REQUIRED",
        message: "Please complete your business details before continuing.",
      });
    }

    next();
  } catch (error) {
    console.error("Require business middleware error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
