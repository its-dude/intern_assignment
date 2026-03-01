import { Request, Response } from "express"
import { notesService } from "../services/index.services"
import z from "zod"

export const getNotes = async (req: Request, res: Response) => {
    try{
        const notes = await notesService.getNotes(req.userId!)
        return res.status(200).json({success: true, notes})
    }catch (err: any) {
        return res.status(400).json({success: false, message:err.message})
    }
}

const noteSchema = z.object({
    title: z.string().min(2),
    text: z.string().max(500)
})

export const createNote = async (req: Request, res: Response) => {
    const requestBody = noteSchema.safeParse(req.body)

    if (!requestBody.success) {
        const errors = requestBody.error.issues.map(err => ({
            field: err.path[0],
            message: err.message
        }))
        return res.status(400).json({success:false, ...errors})
    }

    try{
        const note = await notesService.createNote(requestBody.data, req.userId as number)
        return res.status(200).json({success: true, message: "note created.", note})
    }catch (err: any) {
        return res.status(400).json({success: false, message:err.message})
    }
}

export const updateNote = async (req: Request, res: Response) => {
    const noteId = Number(req.params.noteId)

    const {title, text} = req.body
    try{
        await notesService.updateNote(noteId, title, text)
        return res.status(200).json({success: true, message: "note updated."})
    }catch (err: any) {
        return res.status(400).json({success: false, message:err.message})
    }
}
