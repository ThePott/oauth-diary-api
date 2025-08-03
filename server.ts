import express from "express"
import axios from "axios"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()

const app = express()
app.use(express.json())
app.use(express.text())

const corsOptions: cors.CorsOptions = {
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    methods: ["OPTIONS", "GET", "POST"]
}

app.use(cors(corsOptions))

app.listen(3000, () => console.log("server is on port 3000"))