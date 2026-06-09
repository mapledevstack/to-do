import app from "./app.js"
import { env } from "./env.js"

const PORT = env.PORT
const server = app.listen(PORT, () => {
  console.log(`Server running at Port: ${PORT}`)
})

server.on("error", (err) => {
  console.error(err)
  process.exit(1)
})
