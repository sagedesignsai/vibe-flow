import { NextAuthConfig } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { users, activity_logs } from '@/lib/db/schema';
import { compare } from 'bcryptjs';
import NextAuth from 'next-auth';

declare module 'next-auth' {
  interface User {
    id: string;
    email: string;
    name: string | null;
    role: 'user' | 'admin';
    emailVerified: Date | null;
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name: string | null;
      role: 'user' | 'admin';
      emailVerified: Date | null;
    };
  }
}

export const authConfig: NextAuthConfig = {
  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email', placeholder: 'you@example.com' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Please provide both email and password');
        }

        try {
          const userQuery = await db
            .select()
            .from(users)
            .where(eq(users.email, credentials.email as string))
            .limit(1);

          const user = userQuery[0];

          if (!user || !user.password_hash) {
            throw new Error('Invalid email or password');
          }

          const isPasswordValid = await compare(
            credentials.password as string,
            user.password_hash
          );

          if (!isPasswordValid) {
            throw new Error('Invalid email or password');
          }

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: (user.role as 'user' | 'admin') || 'user',
            emailVerified: user.email_verified,
          };
        } catch (error) {
          throw new Error(
            error instanceof Error ? error.message : 'Authentication failed'
          );
        }
      },
    }),
  ],
  pages: {
    signIn: '/signin',
    error: '/error',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role || 'user';
        token.emailVerified = (user as any).emailVerified;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = (token.role as 'user' | 'admin') || 'user';
        session.user.emailVerified = (token.emailVerified as Date) || null;
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      if (url.startsWith('/')) return `${baseUrl}${url}`;
      if (new URL(url).origin === baseUrl) return url;
      return baseUrl;
    },
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60,
  },
  events: {
    async signIn({ user }) {
      try {
        if (user.id) {
          await db.insert(activity_logs).values({
            user_id: user.id,
            action: 'auth.signin',
            resource_type: 'auth',
            metadata: { email: user.email, timestamp: new Date().toISOString() },
          });
        }
      } catch (error) {
        console.error('Failed to log signin:', error);
      }
    },
    async signOut({ token }) {
      try {
        if (token?.sub) {
          await db.insert(activity_logs).values({
            user_id: token.sub,
            action: 'auth.signout',
            resource_type: 'auth',
            metadata: { timestamp: new Date().toISOString() },
          });
        }
      } catch (error) {
        console.error('Failed to log signout:', error);
      }
    },
  },
  trustHost: true,
};

export const { auth, handlers, signIn, signOut } = NextAuth(authConfig);

