import { Hono } from 'hono'

const adminRoutes = new Hono()

// Get all archives (admin view)
adminRoutes.get('/archives', async (c) => {
  return c.json({ message: 'Get all archives (admin view)' })
})

// Update any archive
adminRoutes.put('/archives/:id', async (c) => {
  const id = c.req.param('id')
  return c.json({ message: `Update any archive with id: ${id} (admin)` })
})

// Delete any archive
adminRoutes.delete('/archives/:id', async (c) => {
  const id = c.req.param('id')
  return c.json({ message: `Delete any archive with id: ${id} (admin)` })
})

// Get all users
adminRoutes.get('/users', async (c) => {
  return c.json({ message: 'Get all users (admin)' })
})

// Update user role
adminRoutes.put('/users/:id', async (c) => {
  const id = c.req.param('id')
  return c.json({ message: `Update user role with id: ${id} (admin)` })
})

export { adminRoutes }