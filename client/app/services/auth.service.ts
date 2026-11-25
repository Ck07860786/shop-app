import { apiRequest } from "@/lib/api";
import type { AuthResponse, AuthUser } from "../types/auth.types";

//register api

export const registerUser = async (data:{
    name:string,
    email:string,
    password:string
})=>{
    return apiRequest<AuthResponse>('/api/auth/register',{
        method:"POST",
        body:JSON.stringify(data)
    });
}

//login
export const loginUser = async (data:{
    email:string,
    password:string
})=>{
    return apiRequest<AuthResponse>('/api/auth/login',{
        method:"POST",
        body:JSON.stringify(data)
    });
}