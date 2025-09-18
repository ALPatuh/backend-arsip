import { serve } from '@hono/node-server'
import { app } from './server'

const port = process.env.PORT || 3000

serve({
  fetch: app.fetch,
  port: Number(port),
}, (info) => {
  console.log(`Server is running on port ${info.port}`)
})