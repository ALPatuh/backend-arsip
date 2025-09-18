import { createMiddleware } from 'hono/factory'

// Authentication middleware
const authMiddleware = createMiddleware(async (c, next) => {
  // Get token from Authorization header
  const authHeader = c.req.header('Authorization')
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.json({ error: 'Unauthorized' }, 401)
  }
  
  const token = authHeader.substring(7)
  
  // TODO: Validate token with Supabase
  // For now, we'll just pass through
  await next()
})

// Role-based access control middleware
const rbacMiddleware = (roles: string[]) => {
  return createMiddleware(async (c, next) => {
    // TODO: Check user role from token
    // For now, we'll just pass through
    await next()
  })
}

export { authMiddleware, rbacMiddleware }