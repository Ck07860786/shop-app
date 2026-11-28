import {Request,Response,NextFunction} from 'express'
import jwt,{JwtPayload} from 'jsonwebtoken'


interface TokenPayload extends JwtPayload{
    userId: number;
  role: string;
}

export const protect=(
    req:Request,
    res:Response,
    next:NextFunction

)=>{
    try {
        const token = req.cookies?.token;
        if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login first.",
      });
    }

    const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET!
    ) as TokenPayload

    res.locals.auth ={
        userId: decoded.userId,
      role: decoded.role,
    }
        
    next()
    } catch (error) {

        return res.status(401).json({
          success: false,
          message:"Invalid or expired token."
        })
        
    }
}