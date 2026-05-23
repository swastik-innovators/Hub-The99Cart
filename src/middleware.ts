import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Extract token and role from cookies
  const userToken = request.cookies.get('auth_token')?.value;
  const userRole = request.cookies.get('user_role')?.value; // MASTER_ADMIN, SELLER, CUSTOMER

  const isAuthRoute = pathname.startsWith('/login') || pathname.startsWith('/register');
  const isDashboardRoute = pathname.startsWith('/dashboard');

  // If already logged in as MASTER_ADMIN, send to Admin Dashboard
  if (userToken && userRole === 'MASTER_ADMIN') {
    if (isAuthRoute || pathname === '/') {
      return NextResponse.redirect(new URL('/dashboard/admin', request.url));
    }
  }

  // Protect Admin Dashboard - only allow MASTER_ADMIN role
  if (isDashboardRoute) {
    if (!userToken || userRole !== 'MASTER_ADMIN') {
      // Clear potential invalid cookies and redirect to login
      const response = NextResponse.redirect(new URL('/login', request.url));
      response.cookies.delete('auth_token');
      response.cookies.delete('user_role');
      response.cookies.delete('onboarding_completed');
      return response;
    }
  }

  // Direct root access to login page
  if (pathname === '/') {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/login',
    '/register',
    '/',
  ],
};
