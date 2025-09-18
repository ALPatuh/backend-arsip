# Archive Backend API

This is the backend API for the Archive application, built with Hono.js and Supabase.

## Features

- User authentication (register, login, logout)
- Archive management (CRUD operations)
- File storage with Supabase Storage
- Role-based access control (user vs admin)
- Search and filter functionality

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/user` - Get current user info

### Archives
- `GET /api/archives` - Get all archives (with pagination)
- `GET /api/archives/:id` - Get specific archive
- `POST /api/archives` - Create new archive item
- `PUT /api/archives/:id` - Update archive item
- `DELETE /api/archives/:id` - Delete archive item
- `GET /api/archives/search` - Search archives

### User Profile
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Admin
- `GET /api/admin/archives` - Get all archives (admin view)
- `PUT /api/admin/archives/:id` - Update any archive
- `DELETE /api/admin/archives/:id` - Delete any archive
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id` - Update user role

## Setup

1. Install dependencies:
```sh
bun install
```

2. Create a Supabase project and configure the database schema (see SUPABASE_SETUP.md)

3. Set environment variables:
```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key
SUPABASE_SERVICE_KEY=your_supabase_service_role_key
```

4. Run the development server:
```sh
bun run dev
```

The API will be available at http://localhost:3000
