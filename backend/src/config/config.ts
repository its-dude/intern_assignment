import 'dotenv/config'

export const config = {
    jwt:{
        secret: process.env.JWT_SECRET!,
        expiresIn: process.env.JWT_EXPIRES_IN!
    },
    port: process.env.PORT,
    db: process.env.DATABASE_URL
}
