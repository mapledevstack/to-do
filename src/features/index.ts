import todosRouter from "./todos/todos.routes.js"
import type MessageResponse from "../interfaces/message-response.js"
import { Request, Response, Router } from "express"

const router = Router()

router.get('/', (req: Request, res: Response<MessageResponse>) => {
  res.json({
    message: "API - 👋🌎🌍🌏"
  })
})

router.use('/todos', todosRouter)

export default router
