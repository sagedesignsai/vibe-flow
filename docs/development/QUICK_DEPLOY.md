# Quick Deployment Guide

## 🚀 Deploy to Vercel in 5 Minutes

### Step 1: Set Environment Variables

In your Vercel project settings, add these environment variables:

```
DATABASE_URL=postgresql://[user:password]@[host]:5432/[database]
NEXTAUTH_SECRET=<generate-with: openssl rand -base64 32>
NEXTAUTH_URL=https://your-domain.vercel.app
```

### Step 2: Deploy

```bash
vercel deploy
```

Or push to GitHub and connect to Vercel for automatic deployments.

### Step 3: Verify

1. Visit your deployment URL
2. Create account at `/auth/signup`
3. Sign in
4. Create a project
5. Test functionality

## 📋 Pre-Deployment Checklist

- [x] Database URL is valid (Neon connection string)
- [x] NEXTAUTH_SECRET is strong (32+ chars)
- [x] NEXTAUTH_URL matches your domain
- [x] All secrets are in Vercel, NOT in code
- [x] package.json has all dependencies
- [x] No .env.local in version control

## 🔑 Getting Environment Variables

### Database URL
Go to Neon Console:
1. Select your project
2. Copy connection string
3. Set as DATABASE_URL

### NEXTAUTH_SECRET
Generate secure secret:
```bash
openssl rand -base64 32
```

### NEXTAUTH_URL
Your production domain:
```
https://yourapp.vercel.app
```

## ✅ Verification Steps

### 1. Auth Works
- Sign up creates user
- User in database with bcrypt hash
- Sign in works with JWT

### 2. Projects Work
- Create project stores in DB
- List shows user's projects
- Delete removes from DB

### 3. Canvas Works
- Design canvas renders
- Logic canvas initializes
- AI agents respond

### 4. Logs Work
- Activity logged to DB
- Timestamps accurate
- User actions tracked

## 🔧 Troubleshooting

### "Database connection failed"
```
✓ Check DATABASE_URL in Vercel
✓ Verify Neon project is running
✓ Check IP allowlist
```

### "Auth error on signin"
```
✓ Check NEXTAUTH_SECRET is set
✓ Verify NEXTAUTH_URL matches domain
✓ Check database is populated
```

### "502 Bad Gateway"
```
✓ Check server logs in Vercel
✓ Verify DATABASE_URL syntax
✓ Check memory/compute limits
```

## 📊 Monitoring

Monitor your deployment at:
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Neon Console**: https://console.neon.tech
- **Real-time logs**: `vercel logs <deployment-url>`

## 🎉 Success!

Your VibeFlow instance is now live at:
```
https://your-domain.vercel.app
```

Users can:
- Register and sign in
- Create design projects
- Edit designs and logic
- Generate code
- Manage profile

## 💡 Optional Customizations

### Add Custom Domain
In Vercel Settings → Domains

### Enable Analytics
Vercel Web Analytics is built-in

### Add Monitoring
Connect to Sentry or Datadog

### Enable CI/CD
Automatic deploys on GitHub push

## 📞 Support

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Neon Docs: https://neon.tech/docs
- AuthJS Docs: https://authjs.dev/docs

---

**You're deployed!** 🎉

Start using VibeFlow at your production URL.
