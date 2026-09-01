import type { NextFunction,Request,Response } from "express";
import jwt from 'jsonwebtoken';
import { UserRole } from "../types/auth";
interface userPayload{
    email:string;
    role:UserRole;
    id:number;
}
export interface authenticateRequest extends Request{
    user?:userPayload|jwt.JwtPayload;
}
export const authentication=(req:authenticateRequest,res:Response,next:NextFunction):void=>{
    const authHeader=req.headers.authorization;

    if(!authHeader||!authHeader.startsWith('Bearer ')){
        res.status(401).json({
            error:"unauthorized",
        });
        return ;
    }

    const token=authHeader.substring(7);

    const secret=process.env.JWT_SECRET;
    
    if(!secret){
         res.status(401).json({
            error:"JWT_SECRET is missing",
        });
        return ;
    
    }
    
    try{
        const decoder=jwt.verify(token,secret);

        if(typeof decoder==='string')
        {
             res.status(401).json({
            error:"unauthorized",
        });
        return ;
        }
        req.user=decoder
        next();
    }
    catch{
          res.status(401).json({
            error:"unauthorized",
        });
    }
}