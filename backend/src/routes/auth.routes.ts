import express from "express"
import { authController } from "../controllers/index.controllers"

export const authRouter = express.Router()

authRouter.post('/signup', authController.signup)
authRouter.post('/signin', authController.signin)