import { randomBytes } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

import { getProjectRouting } from '@/config/getProjectRouting';
import { getDefaultProjectRoute } from '@/config/projectRoutes';
import { getContainer } from '@/container';
import { getEffectiveRuntime } from '@/services/demo/demoRuntime';
import { sessionCookieName } from '@/services/session/sessionCodec';

const redirectHeaders = { 'Cache-Control': 'private, no-store' };

// **************************************
// MARK: - APPLY DOCUMENT SECURITY POLICY
// **************************************

function renderPage(request: NextRequest) {

  const nonce = randomBytes(16).toString('base64');
  const development = process.env.NODE_ENV === 'development';
  const policy = `
    script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${development ? " 'unsafe-eval'" : ''};
    object-src 'none';
    base-uri 'none';
    form-action 'self';
    frame-ancestors 'self';
    worker-src 'self' blob:;
    frame-src https://www.youtube-nocookie.com https://player.vimeo.com https://open.spotify.com;
  `.replace(/\s+/g, ' ').trim();
  // Next reads the request policy to nonce its own scripts. Replace both incoming values.
  const headers = new Headers(request.headers);
  headers.set('x-nonce', nonce);
  headers.set('Content-Security-Policy', policy);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set('Content-Security-Policy', policy);
  return response;

}

// **************************************
// MARK: - PROXY PROTECTED ROUTE
// **************************************

export async function proxy(request: NextRequest) {

  const { pathname } = request.nextUrl;
  if (pathname === '/' || pathname === '/privacy' || pathname === '/blog' || pathname.startsWith('/blog/')) {
    return renderPage(request);
  }
  const token = request.cookies.get(sessionCookieName)?.value;
  const runtime = token ? await getEffectiveRuntime(request.cookies) : null;
  const session = runtime ? await (await getContainer(runtime.demoMode)).sessionService.read(token) : null;
  const authRoute = ['/login', '/signup'].includes(pathname);
  if (!session && !authRoute) {

    const url = new URL('/login', request.url);
    url.searchParams.set(
      'redirectTo',
      request.nextUrl.pathname + request.nextUrl.search,
    );
    return NextResponse.redirect(url, { headers: redirectHeaders });

  }
  if (session && authRoute) {

    const destination = getDefaultProjectRoute(getProjectRouting(), session.user.role);
    return NextResponse.redirect(new URL(destination, request.url), { headers: redirectHeaders });

  }
  return renderPage(request);

}

export const config = {
  matcher: [
    '/',
    '/privacy',
    '/blog/:path*',
    '/login',
    '/signup',
    '/dashboard/:path*',
    '/users/:path*',
    '/feature-requests/:path*',
    '/settings/:path*',
    '/dev-settings/:path*',
    '/profile/:path*',
    '/experience/:path*',
    '/chat/:path*',
    '/jobs/:path*',
    '/notifications/:path*',
    '/saved/:path*',
    '/onboarding/:path*',
    '/help/:path*',
    '/admin/:path*',
  ],
};
