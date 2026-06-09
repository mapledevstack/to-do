import { Request, Response, Router } from "express";
import { Todos } from "./todos.model";

const router = Router()

router.get('/', async(req: Request, res: Response) => {
  const todos = await Todos.find()
  res.json(todos)
})

export default router
