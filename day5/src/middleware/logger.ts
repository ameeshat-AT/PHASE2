import type{Request,Response,NextFunction} from 'express'
export const Logger=(req:Request,res:Response,next:NextFunction)=>{
    console.log(`Request type:${req.method} Endpoint:${req.originalUrl}`);
    next();
}