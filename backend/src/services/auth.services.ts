import { Role } from "@prisma/client"
import { createUser, findUserByEmail } from "../repository/user.repo"
import jwt from "jsonwebtoken"
import { StringValue } from 'ms'
import bcrypt from "bcrypt"
import { config } from "../config/config"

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

export const signin = async (data: {email: string, password: string}) => {
    const user = await findUserByEmail(data.email)

    if (!user) {
        throw new Error("Invalid email or password")
    }

    const isPasswordMatched = await bcrypt.compare(data.password, user.password)

    if (!isPasswordMatched) {
        throw new Error("Invalid email or password")
    }

    const token = jwt.sign({userId: user.id}, config.jwt.secret as string, {expiresIn: config.jwt.expiresIn as StringValue})

    return token
}
