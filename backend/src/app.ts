import express from "express"
import cors from "cors"
import healthRoutes from "./routes/health.routes"
import servicesRoutes from "./routes/services.routes"

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api", healthRoutes)
app.use("/api", servicesRoutes)

export default app
