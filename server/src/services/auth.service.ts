import bcrypt from "bcrypt";
import type { RegisterInput } from "../validators/auth.validator";
import { prisma } from "../config/db";




export const registerUser= async (data:RegisterInput) =>{

    const alreadyExist = await prisma.user.findUnique({
        where:{
            email: data.email,
        }
    })

    if(alreadyExist){
        throw new Error("Email is already registered")
    }

    const hashPassword = await bcrypt.hash(data.password, 12)

    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password:hashPassword,
        },

        select:{
            id:true,
            password:true,
            role:true,
            createdAt:true,
        },
    })

    return user;
}

 