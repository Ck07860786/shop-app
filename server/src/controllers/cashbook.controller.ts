import type {Request, Response} from "express"
import { CreateCashbookSchema, UpdateCashbookSchema } from "../validators/cashbook.validator"
import { createCashbookEntry,deleteCashbookEntry,getCashbookEntries, updateCashbookEntry} from "../services/cashbook.service"


export const createEntry = async(
    req:Request,
    res:Response,
)=>{
    try {
        const userId = await res.locals.auth?.userId;

        if(!userId){
            return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
        }

        const validation = CreateCashbookSchema.safeParse(req.body);

         if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
    }

      const entry = await createCashbookEntry(
      userId,
      validation.data
    );

    return res.status(201).json({
      success: true,
      message: "Transaction created successfully",
      data: {
        entry: {
          ...entry,
          amount: entry.amount.toString(),
        },
      },
    });
        
    } catch (error) {
         console.error("Create cashbook error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  
        
    }
}

export const getEntries = async(
    req:Request,
    res:Response
)=>{
    try {

         const userId = res.locals.auth?.userId;
           if(!userId){
            return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
        }

        const entries = await getCashbookEntries(userId);
           return res.status(200).json({
      success: true,
      message: "Cashbook entries fetched successfully",
      data: {
        entries: entries.map((entry) => ({
          ...entry,
          amount: entry.amount.toString(),
        })),
      },
    });

        
    } catch (error) {
       
         console.error("Get cashbook entries error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
        
    }


    export const updateEntry = async(
        req:Request,
        res:Response
    )=>{
        try {

              const userId = res.locals.auth?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const entryId = Number(req.params.id);

     if (!Number.isInteger(entryId) || entryId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction ID",
      });
    }

    const validation = UpdateCashbookSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
    }

     const entry = await updateCashbookEntry(
      userId,
      entryId,
      validation.data
    );

     if (!entry) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

        return res.status(200).json({
      success: true,
      message: "Transaction updated successfully",
      data: {
        entry: {
          ...entry,
          amount: entry.amount.toString(),
        },
      },
    });


            
        } catch (error) {
            console.error("Update cashbook entry:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  
        }
    }


    export const deleteEntry = async (
  req: Request,
  res: Response
) => {
  try {
 
    const userId = res.locals.auth?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

   
    const entryId = Number(req.params.id);

    if (!Number.isInteger(entryId) || entryId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction ID",
      });
    }

  
    const deleted = await deleteCashbookEntry(
      userId,
      entryId
    );


    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }


    return res.status(200).json({
      success: true,
      message: "Transaction deleted successfully",
    });

  } catch (error) {
    console.error("Delete cashbook entry error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};