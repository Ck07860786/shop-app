import type { Request,Response } from "express";
import { registerSchema } from "../validators/auth.validator";
import { registerUser } from "../services/auth.service";
import { success } from "zod";



export const register = async(req:Request, res:Response)=>{

    try {

        const validation = registerSchema.safeParse(req.body)
    if(!validation.success){
        return res.status(400).json({
        success: false,
        message: "Validation failed", 
      });
    }

    const user = await registerUser(validation.data)

    return res.status(201).json({
        success:true,
        message:'Account created successfully',
        data:user,
    })
        
    } catch (error) {
        return res.status(500).json({
            success:false,
            message: error instanceof Error 
            ? error.message
            :"Something went wrong"
           
        })
        
    }
}