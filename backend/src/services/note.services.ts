import { getNotesByUserId, createANote, updateNoteById} from "../repository/notes.repo"

export const getNotes = (userId: number) => {
    return getNotesByUserId(userId)
}

export const createNote = (note: { title: string, text: string }, userId: number) => {
    return createANote(note, userId)
}

export const updateNote = (noteId: number, title?: string, text?: string) => {

    if (!noteId) {
        throw new Error("NoteId required.")
    }

    const updateData: { title?: string, text?: string } = {}

    if (title !== undefined) updateData.title = title
    if (text !== undefined) updateData.text = text

    if (Object.keys(updateData).length === 0) {
        throw new Error("Nothing to update");
    }

    try {
       return updateNoteById(noteId, updateData);
    } catch (error) {
        throw new Error("Note not found");
    }
}