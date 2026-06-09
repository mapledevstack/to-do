import emojiRouter from "./emojis.js"
import type MessageResponse from "../interfaces/message-response.js"
import { Request, Response, Router } from "express"

const router = Router()

router.get('/', (req: Request, res: Response<MessageResponse>) => {
  res.json({
    message: "API - 👋🌎🌍🌏"
  })
})

router.use('/emojis', emojiRouter)

export default router
// import express from "express";

// import type MessageResponse from "../interfaces/message-response.js";

// import emojis from "./emojis.js";

// const router = express.Router();

// router.get<object, MessageResponse>("/", (req, res) => {
//   res.json({
//     message: "API - 👋🌎🌍🌏",
//   });
// });

// router.use("/emojis", emojis);

// export default router;
