import { Role } from "@prisma/client"
import { createUser, findUserByEmail } from "../repository/user.repo"
import bcrypt from "bcrypt"

export const signup = async (data: {firstName: string, email: string, password: string}) => {
    const user = await findUserByEmail(data.email)

    if (user) {
        throw new Error("User already exists.")
    }
    
    const userData = {...data, role: Role.USER}
    const hashedPassword = await bcrypt.hash(userData.password, 10)
    userData.password = hashedPassword
    
    return  createUser(userData)
}
