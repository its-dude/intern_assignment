import express from "express"
import { config } from "./config/config"
import { authRouter } from "./routes/auth.routes"
import { notesRouter } from "./routes/notes.routes"
const app = express()

app.use(express.json())
app.use('/api/v1/auth/', authRouter)
app.use('/api/v1/notes/', notesRouter)

app.get('/health', (req, res)=>{
    res.status(200).json({message: "server is up!"})
})

app.listen(config.port, ()=>{
    console.log(`server is running on port ${config.port}`)
})