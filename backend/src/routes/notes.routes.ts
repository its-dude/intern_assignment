import express from "express"
import { notesController } from "../controllers/index.controllers"
import { auth } from "../middlewares/auth.middleware"

export const notesRouter = express.Router()

notesRouter.get('/', auth, notesController.getNotes)
notesRouter.post('/', auth, notesController.createNote)
notesRouter.patch('/:noteId', auth, notesController.updateNote)