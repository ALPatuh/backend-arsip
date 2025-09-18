import { Hono } from 'hono'
import { SupabaseService } from '../services/supabase'
import { StorageService } from '../services/storage'

const supabaseService = new SupabaseService()
const storageService = new StorageService()

// Define custom context type
type Variables = {
  userId: string
}

const archiveRoutes = new Hono<{ Variables: Variables }>()

// Helper function to get error message
const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message
  }
  return String(error)
}

// Middleware to get user ID from auth (this would be implemented properly)
archiveRoutes.use('*', async (c, next) => {
  // In a real implementation, you would verify the JWT token here
  // For now, we'll mock the user ID
  c.set('userId', 'mock-user-id')
  await next()
})

// Get all archives (with pagination)
archiveRoutes.get('/', async (c) => {
  try {
    const userId = c.get('userId')
    const archives = await supabaseService.getArchives(userId)
    return c.json(archives)
  } catch (error) {
    return c.json({ error: getErrorMessage(error) }, 500)
  }
})

// Get specific archive
archiveRoutes.get('/:id', async (c) => {
  try {
    const id = c.req.param('id')
    const archive = await supabaseService.getArchiveById(id)
    if (!archive) {
      return c.json({ error: 'Archive not found' }, 404)
    }
    return c.json(archive)
  } catch (error) {
    return c.json({ error: getErrorMessage(error) }, 500)
  }
})

// Create new archive item
archiveRoutes.post('/', async (c) => {
  try {
    const userId = c.get('userId')
    const body = await c.req.json()
    
    const archiveData = {
      ...body,
      created_by: userId
    }
    
    const archive = await supabaseService.createArchive(archiveData)
    return c.json(archive, 201)
  } catch (error) {
    return c.json({ error: getErrorMessage(error) }, 500)
  }
})

// Update archive item
archiveRoutes.put('/:id', async (c) => {
  try {
    const id = c.req.param('id')
    const userId = c.get('userId')
    const body = await c.req.json()
    
    // Check if user owns this archive
    const existingArchive = await supabaseService.getArchiveById(id)
    if (!existingArchive || existingArchive.created_by !== userId) {
      return c.json({ error: 'Unauthorized' }, 403)
    }
    
    const archive = await supabaseService.updateArchive(id, body)
    return c.json(archive)
  } catch (error) {
    return c.json({ error: getErrorMessage(error) }, 500)
  }
})

// Delete archive item
archiveRoutes.delete('/:id', async (c) => {
  try {
    const id = c.req.param('id')
    const userId = c.get('userId')
    
    // Check if user owns this archive
    const existingArchive = await supabaseService.getArchiveById(id)
    if (!existingArchive || existingArchive.created_by !== userId) {
      return c.json({ error: 'Unauthorized' }, 403)
    }
    
    // Delete associated file if it exists
    if (existingArchive.file_url) {
      try {
        await storageService.deleteFile(existingArchive.file_url)
      } catch (error) {
        // Log error but continue with archive deletion
        console.error('Error deleting file:', error)
      }
    }
    
    await supabaseService.deleteArchive(id)
    return c.json({ message: 'Archive deleted successfully' })
  } catch (error) {
    return c.json({ error: getErrorMessage(error) }, 500)
  }
})

// Search archives
archiveRoutes.get('/search', async (c) => {
  try {
    const userId = c.get('userId')
    const query = c.req.query('q') || ''
    
    // Simple search implementation
    const { data, error } = await supabaseService['client']  // Accessing private property - this needs to be fixed in SupabaseService
      .from('archive_items')
      .select('*')
      .eq('created_by', userId)
      .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
      .order('created_at', { ascending: false })

    if (error) throw new Error(error.message)
    return c.json(data)
  } catch (error) {
    return c.json({ error: getErrorMessage(error) }, 500)
  }
})

export { archiveRoutes }