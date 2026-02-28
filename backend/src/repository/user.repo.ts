import { prisma } from "../config/prisma"
import { Role } from "@prisma/client"

export const createUser = (data: {firstName: string, email: string, password: string, role: Role}) => {
    return prisma.user.create({ data })
}

export const findUserByEmail = (email: string) => {
    return prisma.user.findUnique({
        where:{
            email
        }
    })
}

export const findUserById = (id: number) => {
    return prisma.user.findUnique({
        where:{
            id
        }
    })
}
