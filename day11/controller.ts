import type { Request, Response, NextFunction } from 'express';
import { readData,addTicket,view ,updateTicket,deleteTicket} from './queries.ts'
export const listTickets = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const tickets = await readData();
        res.status(200).json([{ message: "here is the list of tikets" }, tickets]);
    }
    catch (e) {
        next(e);
    }
}

export const createTicket=async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const id=req.params.id as string;
        const {customers_id,catogory_id,title,description,status,priority}=req.body;
        const newTicket= await addTicket({id,customers_id,catogory_id,title,description,status,priority})
        res.status(201).json([{ message: "ticket addedd successfully new ticket list" }, newTicket]);
    }
    catch(e){
        next(e);
    }
}

export const viewTicket=async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const id=req.params.id as string;
        const ticket=await view(Number(id));
        res.status(200).json({"tickets details":ticket})
    }
    catch(e){
        next(e);
    }
}

export const statusUpdate=async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const id=req.params.id as string;
        const {status}=req.body;
        console.log(status)
        const updatedTicket=await updateTicket(Number(id),status);
        res.status(200).json({"updated ticket":updatedTicket});
    }
    catch(e)
    {
        next(e);
    }
}

export const deleteItem=async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const id=req.params.id as string
        const newData=await deleteTicket(Number(id))
        res.status(200).json({'deleted successfully new ticket list':newData})
    }
    catch(e){
        next(e)
    }
}