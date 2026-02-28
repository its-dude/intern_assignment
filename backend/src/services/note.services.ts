import {getNotesByUserId} from "../repository/notes.repo"

export const getNotes = (userId: number) => {
    return getNotesByUserId(userId)
}