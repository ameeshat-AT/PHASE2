import express from 'express'
import type{Request,Response,NextFunction} from 'express'
const app=express();
interface requestCountType{
    count:number,
    latestRequest:number
}
const requestCount:Record<string,requestCountType>={};
export const rateLimiter=(req:Request,res:Response,next:NextFunction)=>{
    const ip=req.ip as string;
    const now=Date.now();
    if(!requestCount[ip]){
        requestCount[ip]={count:1,latestRequest:now}
    }
    else{
        const timeSinceLatestRequest=now-requestCount[ip].latestRequest;
        const timeLimit=15*60*1000;

        if(timeSinceLatestRequest<timeLimit){
            requestCount[ip].count+=1;
        }
        else{
            requestCount[ip]={count:1,latestRequest:now}
        }
    }
    const maxRequest=100;

    if(requestCount[ip].count>maxRequest){
        return res.status(429).json({message:"Too many request,please try again"})
    }
    requestCount[ip].latestRequest=now;
    next();
};
