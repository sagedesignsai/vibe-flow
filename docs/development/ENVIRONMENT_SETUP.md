# VibeFlow - Environment Setup Guide

## Prerequisites
- Node.js 18+ 
- Neon PostgreSQL account (already connected)
- Vercel account for deployment

## Environment Variables

Create or update your environment variables in the Vercel project settings under **Settings > Environment Variables**.

### Required Variables

```env
# Database Connection
DATABASE_URL=postgresql://[user]:[password]@[host]/[database]?sslmode=require

# NextAuth Configuration  
NEXTAUTH_SECRET=your-random-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# For Production
NEXTAUTH_URL=https://your-domain.com
```

### Generating NEXTAUTH_SECRET

Run this command to generate a secure secret:
```bash
openssl rand -base64 32
```

Or use Node.js:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Local Development Setup

### 1. Clone and Install
```bash
git clone your-repo
cd vibeflow
npm install
```

### 2. Set Environment Variables
Create a `.env.local` file in the project root:
```env
DATABASE_URL=postgresql://user:password@host/database?sslmode=require
NEXTAUTH_SECRET=your-generated-secret
NEXTAUTH_URL=http://localhost:3000
```

### 3. Run Database Migrations
The database schema has been created. To verify the connection:
```bash
# Optional: Verify database connection
npm run db:check
```

### 4. Start Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Testing Authentication

### Create Test Account
1. Navigate to `http://localhost:3000/auth/signup`
2. Fill in the form:
   - Email: `test@example.com`
   - Name: `Test User`
   - Password: `SecurePassword123`
3. Account will auto-signin and redirect to `/dashboard`

### Test Login
1. Navigate to `http://localhost:3000/auth/signin`
2. Use credentials from signup
3. Should redirect to `/dashboard`

## Database Schema

The Neon database includes these tables:

| Table | Purpose |
|-------|---------|
| users | User accounts and authentication |
| projects | User projects and metadata |
| screens | Design screens in projects |
| elements | SVG elements on screens |
| logic_flows | Logic flow configurations |
| logic_nodes | Workflow nodes |
| logic_edges | Node connections |
| code_versions | Generated code history |
| project_configs | Project settings |
| collaborators | Team permissions |
| activity_logs | Action audit trail |

## Deployment to Vercel

### 1. Connect GitHub Repository
```bash
git push origin main
```

### 2. Deploy to Vercel
```bash
vercel deploy
```

Or connect directly via Vercel Dashboard:
- Go to vercel.com/dashboard
- Click "Add New" → "Project"
- Select your GitHub repository
- Click "Import"

### 3. Configure Environment Variables
In Vercel Project Settings → Environment Variables:
```
DATABASE_URL = your_neon_connection_string
NEXTAUTH_SECRET = your_secret_key
NEXTAUTH_URL = https://your-domain.vercel.app
```

### 4. Deploy
```bash
vercel --prod
```

## Database Backup & Recovery

### Backup
```bash
pg_dump -h [host] -U [user] -d [database] > backup.sql
```

### Restore
```bash
psql -h [host] -U [user] -d [database] < backup.sql
```

## Troubleshooting

### "Database connection failed"
- Verify `DATABASE_URL` in environment variables
- Check Neon dashboard for active connection
- Ensure IP whitelist allows your connection

### "AuthJS error"
- Verify `NEXTAUTH_SECRET` is set
- Check `NEXTAUTH_URL` matches your domain
- Clear browser cookies and try again

### "Password hashing error"
- Ensure `bcryptjs` is installed: `npm install bcryptjs`
- Check Node.js version is 18+

### "Session expires immediately"
- Verify `NEXTAUTH_SECRET` hasn't changed
- Check database `sessions` table is accessible
- Ensure JWT token isn't corrupted

## Production Checklist

- [ ] Set `NEXTAUTH_URL` to production domain
- [ ] Set `NEXTAUTH_SECRET` to new random value
- [ ] Enable HTTPS on domain
- [ ] Set database connection to production Neon
- [ ] Review security headers
- [ ] Enable rate limiting on auth routes
- [ ] Set up monitoring and alerts
- [ ] Test complete user flow
- [ ] Verify email notifications
- [ ] Set up backup procedures

## Security Best Practices

1. **Secrets Management**
   - Never commit `.env.local` to git
   - Use Vercel Environment Variables
   - Rotate `NEXTAUTH_SECRET` regularly

2. **Database Security**
   - Enable SSL/TLS connections
   - Use strong database password
   - Enable Neon Compute Point auto-suspend
   - Regular backups

3. **Authentication**
   - Enforce strong passwords (8+ chars)
   - Use HTTPS only
   - Set secure cookie flags
   - Enable rate limiting

4. **Access Control**
   - Implement role-based access (RBAC)
   - Audit all database queries
   - Review activity logs regularly
   - Restrict API endpoints

## Monitoring & Logging

### Application Monitoring
- Vercel Analytics (automatically included)
- Check deployment logs: `vercel logs`

### Database Monitoring
- Neon Dashboard for query performance
- Monitor connection usage
- Check slow query logs

### Error Tracking
- Check browser console for client errors
- Review server logs in Vercel
- Monitor database error rates

## Support Resources

- **NextAuth.js Docs**: https://authjs.dev
- **Neon Docs**: https://neon.tech/docs
- **Drizzle ORM Docs**: https://orm.drizzle.team
- **Next.js Docs**: https://nextjs.org/docs

---

**Version**: 1.0.0
**Last Updated**: March 29, 2026
