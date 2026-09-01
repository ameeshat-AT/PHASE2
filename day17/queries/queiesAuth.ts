import { prisma } from "../lib/prisma.ts"
import { genereateToken } from "../utils/jwt.ts"
import { UserRole } from "../types/auth.ts"
import bcrypt from "bcryptjs"

const findUserByEmail = async (email: string) => {
    return await prisma.users.findUnique({
        where: {
            email: email
        },
    });
}

export const findUserById = async (id: number) => {
    return await prisma.users.findUnique({
        where: {
            id: id
        },
    })
}

const createUserInDb = async (name: string, email: string, role: UserRole, passwordHash: string) => {
    return await prisma.users.create({
        data: {
            name,
            email,
            role:role as UserRole,
            passwordHash,
        },
    });
}


export const registerUser = async (
    name: string,
    email: string,
    role: UserRole,
    password: string
) => {
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
        throw new Error("Email already exist");
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await createUserInDb(name, email, role, passwordHash);
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
    };

}

export const loginUser = async (email: string, password: string) => {
    const user = await findUserByEmail(email);
    if (!user) {
        throw new Error("User is not registered")
    }
    const isValidPassword = await bcrypt.compare(password, user.passwordHash);
    if (!isValidPassword) {
        throw new Error("invalid user credentials");
    }
    
    const token=genereateToken({id:user.id,email:user.email,role:user.role as UserRole});

    return{
        id:user.id,
        name:user.name,
        email:user.email,
        role:user.role,
        token:token
    };
}