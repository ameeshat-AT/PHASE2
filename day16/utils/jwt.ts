import jwt from 'jsonwebtoken'
export const genereateToken=(data:{id:number,email:string,role:string}):string=>{
    const secret=process.env.JWT_SECRET;
    if(!secret){
        throw new Error("secrete is not configured");
    }
    return jwt.sign(data,secret,{
        expiresIn:'2h'
    });
}