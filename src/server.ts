import { config } from 'dotenv'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { authRoutes } from './routes/auth'
import { archiveRoutes } from './routes/archives'

// Load environment variables
config({ path: '.env.local' })

const app = new Hono()

// CORS middleware
app.use('*', cors())

// Health check endpoint
app.get('/', (c) => {
  return c.json({ 
    message: 'Archive API is running!',
    timestamp: new Date().toISOString()
  })
})

// API routes
app.route('/api/auth', authRoutes)
app.route('/api/archives', archiveRoutes)

// Export for Node.js
export default app

const port = process.env.PORT || 3000
console.log(`Server is running on port ${port}`)

export { app }