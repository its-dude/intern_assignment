import { getNotesByUserId, createANote } from "../repository/notes.repo"

export const getNotes = (userId: number) => {
    return getNotesByUserId(userId)
}

export const createNote = (note: { title: string, text: string }, userId: number) => {
    return createANote(note, userId)
}