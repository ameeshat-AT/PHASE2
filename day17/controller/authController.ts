import type { Request,Response,NextFunction } from "express"
import { registerUser,loginUser,findUserById } from "../queries/queiesAuth";
import {authenticateRequest} from "../middleware/auth.middleware"
import { UserRole } from "../types/auth";
const roles:UserRole[]=['user','agent','admin']
export const registerController=async(req:Request,res:Response,next:NextFunction)=>{
    const {name,email,role,password}=req.body;

    if(typeof name!=='string'||name.trim()===""||typeof email!=='string'||email.trim()===""||!roles.includes(role as UserRole)||role.trim()===""||typeof password!=='string'||password.length<3)
    {
        res.status(400).json({
            error:"Validation failed"
        });
        return;

    }
        
    try{
        const newUser=await registerUser(name,email,role,password);
        res.status(201).json({message:"Register successfully"});
    }  
    catch(e:any){
        if(e.message==='Email already exist'){
            res.status(409).json({message:"email already exist"});
            return
        }
        throw e
    }
}

export const loginController=async (req:Request,res:Response,next:NextFunction)=>{
    const{email,password}=req.body;
    if(typeof email!=='string'||email.trim()===""||typeof password!=='string'||password.length<4){
        res.status(400).json({
            error:"validation failed"
        });
        return;
    }

    try{
        const user=await loginUser(email,password);
        res.status(200).json({message:"login successfully",data:user});
    }
    catch(e:any){
        if(e.message==="User is not registered"||e.message==="invalid user credentials"){
            res.status(409).json({message:`${e.message}`})
        }
        throw e
    }
}
export const getCurrentUserController=async (req:authenticateRequest,res:Response,next:NextFunction)=>{
    const user=req.user
    const userDetails=await findUserById(user?.id)
    res.status(200).json({currentUserDetails:{id:userDetails?.id,name:userDetails?.name,email:userDetails?.email,role:userDetails?.role}})
};