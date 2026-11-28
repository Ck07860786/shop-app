import { apiRequest } from "@/lib/api";
import { MeResponse, type AuthResponse } from "../types/auth.types";

//register api
export const registerUser = async (data:{
    name:string,
    email:string,
    password:string
})=>{
    return apiRequest<AuthResponse>('/auth/register',{
        method:"POST",
        body:JSON.stringify(data)
    });
}

//login
export const loginUser = async (data:{
    email:string,
    password:string
})=>{
    return apiRequest<AuthResponse>('/auth/login',{
        method:"POST",
        body:JSON.stringify(data)
    });
}

//get current user
export const getCurrentUser = ()=>{
    return apiRequest<MeResponse>('/auth/me')
}

//logout user
export const logOutUser = () =>{
    return apiRequest<{success: boolean; message: string}>('/auth/logout',{
        method:"POST"
    })
}
