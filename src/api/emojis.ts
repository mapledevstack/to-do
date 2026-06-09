import { Request, Response, Router } from "express";

const router = Router()

type EmojiResponse = string []

router.get('/', (req: Request, res: Response<EmojiResponse>) => {
  res.json(["😀", "😳", "🙄"])
})

export default router
