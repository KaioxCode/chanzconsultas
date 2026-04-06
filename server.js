
import express from "express"
import dotenv from "dotenv"
import path from "path"
import { fileURLToPath } from "url"

import consultaRoutes from "./src/routes/consulta.routes.js"
import adminRoutes from "./src/routes/admin.routes.js"
import requestLogger from "./src/middlewares/requestLogger.js"
import chanzlinks from "./public/links.html"

dotenv.config()

const app = express()
app.use(express.json())
app.use(requestLogger)

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(express.static(path.join(__dirname,"public")))

app.get("/health",(req,res)=>{
  res.json({name:"ChanzAPI",status:"ok"})
})

app.use("/",consultaRoutes)
app.use("/admin",adminRoutes)
app.use("/chanz",chanzlinks)

const PORT = process.env.PORT || 3000
app.listen(PORT,()=>console.log("ChanzAPI running "+PORT))
