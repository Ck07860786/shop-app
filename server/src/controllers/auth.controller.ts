import type { Request,Response } from "express";
import { registerSchema, loginSchema } from "../validators/auth.validator";
import { registerUser, loginUser } from "../services/auth.service";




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

export const login = async(req:Request, res:Response)=>{
    try {

        const validation = await loginSchema.safeParse(req.body)
        if(!validation.success){
        return res.status(400).json({
        success: false,
        message: "Validation failed", 
      });
    }

    const {user,token} = await loginUser(validation.data)

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
      path: "/",
    });

    return res.status(200).json({
        success:true,
        message:"Login Sucessfull",
        data:{
            user,
        }
    });


        
    } catch (error) {

        return res.status(500).json({
            success:false,
            message:error instanceof Error
            ? error.message
            :"something went wrong"
        })
        
    }

}