export interface AuthUser{
    id:number,
    name:string,
    email:string,
    password:string,
    role:"ADMIN" | "MANAGER" | "STAFF";
}

export interface AuthResponse {
    success:boolean,
    message: string,
    date:{
        user:AuthUser,
    };
}

export interface MeResponse{
    success:boolean,
    data:{
        user:AuthUser
    };
}

