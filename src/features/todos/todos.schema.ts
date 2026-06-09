import { z } from "zod"

export const TodoSchema = z.object({
  content: z.string().min(1),
  done: z.boolean().default(false)
})

export type Todo = z.infer<typeof TodoSchema>
