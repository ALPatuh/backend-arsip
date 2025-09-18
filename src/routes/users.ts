import { Hono } from 'hono'

const userRoutes = new Hono()

// Get user profile
userRoutes.get('/profile', async (c) => {
  return c.json({ message: 'Get user profile' })
})

// Update user profile
userRoutes.put('/profile', async (c) => {
  return c.json({ message: 'Update user profile' })
})

export { userRoutes }