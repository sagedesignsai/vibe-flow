# Database & Authentication Setup Guide

## Overview

VibeFlow uses **Neon PostgreSQL** for persistent storage and **AuthJS (NextAuth v5)** for secure authentication with JWT sessions and bcrypt password hashing.

## Database Schema

### Core Tables

#### `users`
- Stores user accounts with email, name, password hash
- Role-based access control (user, admin)
- Email verification tracking
- Timestamps for audit logging

#### `projects`
- User-owned design projects
- Tracks status (draft, active, archived)
- Timestamps for sorting and filtering

#### `screens`
- Individual design screens within projects
- Canvas dimensions and grid settings
- Type classification (component, page, modal)

#### `elements`
- SVG elements placed on screens
- Stores position, size, styling, and custom props
- Z-index for layering
- Locked/hidden states for UI management

#### `logic_flows`
- Node-graph workflows for business logic
- Connected to projects with start node tracking

#### `logic_nodes`
- Individual nodes in logic flows
- Type variants: data, logic, action, api, ai
- Configuration and positioning stored as JSON

#### `logic_edges`
- Connections between nodes
- Optional conditional logic

#### `project_configs`
- Global project settings, variables, exports
- One config per project

#### `code_versions`
- Generated code history
- Codebase structure and generation config snapshots

#### `collaborators`
- Project sharing with role-based permissions (viewer, editor, admin)

#### `activity_logs`
- Audit trail for all user actions
- Resource tracking and metadata logging

## Authentication Flow

### Registration
```typescript
import { registerUser } from '@/app/actions/auth'

const result = await registerUser('user@example.com', 'password123', 'John Doe')
```

### Sign In
```typescript
import { signIn } from 'next-auth/react'

await signIn('credentials', {
  email: 'user@example.com',
  password: 'password123',
  redirect: false
})
```

### Using useAuth Hook
```typescript
'use client'

import { useAuth } from '@/lib/hooks'

export function MyComponent() {
  const { user, isAuthenticated, isLoading, logout } = useAuth()

  if (isLoading) return <Spinner />
  if (!isAuthenticated) return <div>Not logged in</div>

  return (
    <div>
      Welcome {user?.name}!
      <button onClick={logout}>Sign Out</button>
    </div>
  )
}
```

## Server-Side Database Operations

### Server Actions
All database operations are server-side only via server actions in `/app/actions/database.ts`:

```typescript
'use server'

import { createProject, getProjects, updateProject } from '@/app/actions/database'

// Get all projects for authenticated user
const projects = await getProjects(userId)

// Create new project
const project = await createProject('My Project', 'Description')

// Update project
const updated = await updateProject(projectId, { name: 'New Name' })
```

### Protected Routes
Middleware automatically redirects unauthenticated users from:
- `/projects/*`
- `/workspace/*`
- `/api/*` (except `/api/auth` and `/api/register`)

## Environment Variables

Required for production:
```env
# Neon PostgreSQL
DATABASE_URL=postgresql://user:password@host/dbname

# NextAuth
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000  # or your production URL
```

## API Endpoints

### Authentication
- `POST /api/auth/signin` - Sign in with credentials
- `POST /api/auth/signout` - Sign out
- `POST /api/auth/callback/credentials` - Callback handling

### Projects
- `GET /api/projects` - List user's projects (requires auth)
- `POST /api/projects` - Create project (requires auth)
- `PUT /api/projects/[id]` - Update project (requires auth)
- `DELETE /api/projects/[id]` - Delete project (requires auth)

All API endpoints require an authenticated session.

## Client-Side Hooks

### useAuth
```typescript
const { user, isAuthenticated, isLoading, login, logout } = useAuth()
```

### useDatabase
```typescript
const {
  projects,
  isLoadingProjects,
  createProject,
  updateProject,
  deleteProject
} = useDatabase()
```

## Security Features

✅ **Password Hashing**: bcryptjs with 10 salt rounds  
✅ **JWT Sessions**: 30-day expiration  
✅ **HTTP-Only Cookies**: SessionProvider handles secure cookie storage  
✅ **CSRF Protection**: NextAuth built-in  
✅ **Role-Based Access**: User and admin roles  
✅ **Activity Logging**: All actions tracked with timestamps  
✅ **Protected Routes**: Middleware validates auth on server  
✅ **Type Safety**: Full TypeScript definitions for all DB operations

## Migration & Seeding

The database schema is created via SQL migration:

```bash
# Run in Neon console or via client library
psql $DATABASE_URL < scripts/init-db.sql
```

Tables are automatically created with proper indexes and relationships.

## Pages

- `/` - Landing page (redirects to `/projects` if authenticated)
- `/auth/signin` - Sign in page
- `/auth/signup` - Registration page
- `/auth/error` - Auth error page
- `/projects` - Projects dashboard (protected)
- `/projects/[id]` - Project workspace (protected)
- `/settings` - User settings (protected)

## Next Steps

1. ✅ Database schema created with 11 tables
2. ✅ AuthJS configured with Neon
3. ✅ Protected routes with middleware
4. ✅ Sign up, sign in, profile pages
5. ✅ Activity logging on all actions
6. ✅ Server-side database operations
7. ✅ Client-side hooks and stores

Ready for production deployment!
