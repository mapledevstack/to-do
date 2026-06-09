import app from "./app.js"
import { env } from "./env.js"
import { connectDB } from "./config/db.js"

const PORT = env.PORT

app.listen(PORT, async() => {
  await connectDB()
  console.log(`Server running at Port: ${PORT}`)
})
