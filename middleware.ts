import { auth } from '@/auth';
import { NextRequest, NextResponse } from 'next/server';

export const config = {
  matcher: [
    '/dashboard/:path*', 
    '/projects/:path*', 
    '/workspace/:path*', 
    '/api/:path*',
    '/templates/:path*',
    '/activity/:path*',
    '/settings/:path*'
  ],
};

export async function middleware(request: NextRequest) {
  const session = await auth();
  const pathname = request.nextUrl.pathname;

  // Protected routes that require authentication
  const protectedRoutes = ['/dashboard', '/projects', '/workspace'];
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route));

  // API routes that require authentication
  const publicApiRoutes = ['/api/auth', '/api/register', '/api/signup', '/onboarding'];
  const isPublicApi = publicApiRoutes.some((route) => pathname.startsWith(route));

  // Check protected routes
  if (isProtectedRoute && !session) {
    return NextResponse.redirect(new URL('/signin', request.url));
  }

  // Check API protection
  if (pathname.startsWith('/api/') && !isPublicApi && !session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.next();
}

