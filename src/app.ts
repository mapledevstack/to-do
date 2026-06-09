import express, { Request, Response, response } from "express"
import cors from "cors"
import MessageResponse from "./interfaces/message-response"
import apiRouter from "./features/index"
import morgan from "morgan"
import helmet from "helmet"
import * as middlewares from "./middlewares"

const app = express()
app.use(express.json())
app.use(cors())
app.use(morgan("dev"))
app.use(helmet())


app.get('/', (req: Request, res: Response<MessageResponse>) => {
  res.json({
    "message": "🦄🌈✨👋🌎🌍🌏✨🌈🦄"
  })
})

app.use('/api/v1', apiRouter)

app.use(middlewares.notFound)
app.use(middlewares.errorHandler)

export default app
