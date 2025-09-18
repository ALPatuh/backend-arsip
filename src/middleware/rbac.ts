import { createMiddleware } from 'hono/factory'

// Role-based access control middleware
const rbacMiddleware = (roles: string[]) => {
  return createMiddleware(async (c, next) => {
    // TODO: Get user role from validated token
    // For now, we'll simulate user role checking
    const userRole = 'user' // This would come from token validation
    
    if (!roles.includes(userRole)) {
      return c.json({ error: 'Forbidden: Insufficient permissions' }, 403)
    }
    
    await next()
  })
}

export { rbacMiddleware }