import {Response,NextFunction}from 'express';
import { authenticateRequest } from './auth.middleware';
import { UserRole } from '../types/auth';
export const authorization=(...allowedRoles:UserRole[])=>{
    return function(req:authenticateRequest,res:Response,next:NextFunction):void{
        if(!req.user){
            res.status(401).json({
                error:"Unauthorized",
                statusCode:401,
            });
            return;
        }

        if(!allowedRoles.includes(req.user.role)){
            res.status(403).json({
                error:"user is not allowed to use it"
            });
            return;
        }
        next();
    };
}