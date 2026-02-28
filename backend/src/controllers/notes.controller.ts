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

