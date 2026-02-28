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