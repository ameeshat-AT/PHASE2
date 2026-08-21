import { prisma } from "../lib/prisma.ts"
interface ticketType{
    id:string;
    customers_id:number;
    catogory_id:number;
    title:string;
    description:string;
    status:string;
    priority:string;
}

export const readData = async () => {
    try {
        const data = await prisma.ticket.findMany();
        return data;
    }
    catch (e) {
        throw e;
    }
}
export const addTicket=async(newData:ticketType)=>{
    try{
        const return_data=prisma.ticket.create({data:{id:Number(newData.id),customers_id:newData.customers_id,catogory_id:newData.catogory_id,title:newData.title,description:newData.description,status:newData.status,priority:newData.priority}})
        // console.log(return_data)
        return return_data;
    }
    catch(e){
        throw e;
    }
}

export const view=async(id:number)=>{
    try{
        const data=await prisma.ticket.findUnique({
            where:{id:id},
        });
        return data;
    }
    catch(e){
        throw e;
    }
}

export const updateTicket=async(id:number,status:string)=>{
    try{
        const updatedData=await prisma.ticket.update({
            where:{id:id},data:{status:status}
        })
        return updatedData
    }
    catch(e){
        throw e;
    }
}

export const deleteTicket=async(id:number)=>{
    try{
        const dltUser=await prisma.ticket.delete({where:{id:id}})
        return dltUser;
    }
    catch(e){
        throw e;
    }
}
