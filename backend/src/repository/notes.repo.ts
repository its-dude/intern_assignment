import { prisma } from "../config/prisma"

export const getNotesByUserId = (userId: number) => {
    return prisma.note.findMany({
        where: {
            userId
        },
        select: {
            id: true,
            title: true,
            text: true
        }
    })
}

export const createANote = (note: { title: string, text: string }, userId: number) => {
    return prisma.note.create({
        data: {
            title: note.title,
            text: note.text,
            userId: userId
        }
    })
}

export const updateNoteById = (noteId: number, updateData:{title?: string, text?: string}) => {
    return prisma.note.update({
        where:{
            id: noteId
        },
        data: updateData
    })
}