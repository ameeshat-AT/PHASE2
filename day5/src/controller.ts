import type { Type } from "./types.ts";
import { readStorage, view, detete, updateStatus, assign, createTiket } from "./services.ts";
import type { Request, Response, NextFunction } from 'express'

export const list = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const tikets = await readStorage();
        res.status(200).json([{ message: "Here is the list of all tikets " }, tikets])
    }

    catch (e) {
        next(e);
    }
}

export const create = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const error: string[] = [];
        const id = req.params.id as string;
        const { title, description, priority, status, assignee } = req.body as Type
        if (typeof title !== 'string' || title.trim() === '') {
            error.push("title is required and can't be blank")
        }
        if (!['high', 'medium', 'low'].includes(priority)) {
            error.push("priority must be low medium or high")
        }
        if (typeof description !== 'string' || description.trim() === '') {
            error.push("description is required and can't be blank")
        }
        if (typeof assignee !== 'string' && assignee !== null) {
            error.push("Assignee must be a string containing name or null")
        }
        if (!['pending', 'completed'].includes(status)) {
            error.push("status must be completed or pending")
        }
        if (error.length !== 0) {
            res.status(400).json({ err: "validation error", details: error });
            return;
        }
        const newTask = await createTiket({ id, title, description, priority, status, assignee })
        res.status(201).json([{ message: "task created successfully" }, newTask]);
    }
    catch (err) {
        next(err);
    }
}

export const viewCard= async (req:Request,res:Response,next:NextFunction)=>{
    try{
        const id=req.params.id as string;
        const task=await view(id);
        res.status(200).json([{message:"here is the details of the ticket"},[task||{}]]);
    }
    catch(e){
        next(e);
    }
}
export const statusUpdate=async (req:Request,res:Response,next:NextFunction)=>{
    try{
        const id=req.params.id as string;
        const {status}=req.body;
        if(!['pending','completed'].includes(status)){
            res.status(400).json("Validation error");
            return;
        }
        const updatedToken=await updateStatus(id,status)
        if(!updatedToken){
            res.status(404).json("Ticket not present");
            return;
        }
        res.status(200).json([{message:"updated status successfully "},updatedToken])
    }
    catch(e){
        next(e);
    }
}

export const assignName=async (req:Request,res:Response,next:NextFunction)=>{
    try{
        const id=req.params.id as string;
        const assignee=req.body;
        console.log("Arriving request body:", req.body);
        console.log("Parsed assignee value:", assignee, "Type:", typeof assignee);
        if(typeof assignee!=='string' && assignee!==null){
            res.status(400).json("Validation error");
            return;
        }
        const updatedToken=await assign(id,assignee)
        if(!updatedToken){
            res.status(404).json("Ticket not present");
            return;
        }
        res.status(200).json([{message:"assign successfully "},updatedToken])
    }
    catch(e){
        next(e);
    }
}

export const deleteToken=async(req:Request,res:Response,next:NextFunction)=>{
   try {
        const  id  = req.params.id as string
        const updatedList = await detete(id);
        if (!updatedList) {
            res.status(404).json([{ message: "user not exist in the  userlist:" }, await readStorage()]);
            return;
        }
        res.status(200).json([{ message: "user deleted successfully new userlist:" }, updatedList]);
    } catch (err) {
        next(err);
    }
}