import dotenv from 'dotenv';
dotenv.config();
// @ts-ignore - Bypasses the strict ESM/CJS package.json exports mapping bug
import pg from 'pg';

const { Pool } = pg;
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME ,
    password: process.env.DB_PASSWORD ,
    port: 5432
})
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
        const data = await pool.query('select * from ticket');
        return data.rows;
    }
    catch (e) {
        throw e;
    }
}
export const addTicket=async(data:ticketType)=>{
    try{
        await pool.query('insert into ticket values($1,$2,$3,$4,$5,$6,$7) returning *',[Number(data.id),data.customers_id,data.catogory_id,data.title,data.description,data.status,data.priority]);
        const return_data=await readData();
        // console.log(return_data)
        return return_data;
    }
    catch(e){
        throw e;
    }
}

export const view=async(id:Number)=>{
    try{
        const data=await pool.query(`select * from ticket where id=${id}`)
        return data.rows;
    }
    catch(e){
        throw e;
    }
}

export const updateTicket=async(id:Number,status:string)=>{
    try{
        await pool.query('update ticket set status=$1 where id=$2 returning *',[status,id]);
        const updatedData=await view(id);
        return updatedData
    }
    catch(e){
        throw e;
    }
}

export const deleteTicket=async(id:Number)=>{
    try{
        await pool.query('delete from ticket where id=$1 returning*',[id])
        const data=await readData();
        return data;
    }
    catch(e){
        throw e;
    }
}
