import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { init } from '@instantdb/admin';

// Initialize InstantDB admin SDK with hardcoded values for now
const APP_ID = 'a2468156-cdcd-4157-81a2-8a9ce31325c8';
const ADMIN_TOKEN = 'c5471f93-6e11-4f68-8c20-809c6fc243ca';
const db = init({ appId: APP_ID, adminToken: ADMIN_TOKEN });

export async function middleware(request: NextRequest) {
  console.log('🔍 Middleware debugging for:', request.nextUrl.pathname);
  
  // Skip middleware for non-admin routes
  if (!request.nextUrl.pathname.startsWith('/admin')) {
    console.log('✅ Non-admin route, skipping middleware');
    return NextResponse.next();
  }

  console.log('🛡️ Admin route detected, checking authorization...');

  try {
    // Get InstantDB session token from cookies
    const sessionToken = request.cookies.get('instant_token')?.value;
    console.log('🍪 Session token found:', !!sessionToken);
    console.log('🍪 All cookies:', request.cookies.getAll().map(c => c.name));

    if (!sessionToken) {
      console.log('❌ No session token found, redirecting to home');
      return NextResponse.redirect(new URL('/', request.url));
    }

    // Verify the session with InstantDB
    console.log('🔐 Verifying session token...');
    const authResult = await db.auth.verifyToken(sessionToken);
    console.log('✅ Auth result:', !!authResult);
    
    if (!authResult) {
      console.log('❌ Invalid session token, redirecting to home');
      return NextResponse.redirect(new URL('/', request.url));
    }

    console.log('👤 User authenticated:', authResult.id);

    // Get user's profile to check admin status
    console.log('🔍 Checking admin status...');
    const userProfiles = await db.query({
      profiles: {
        $: {
          where: { uid: authResult.id }
        }
      }
    });

    const profiles = (userProfiles as any).profiles || [];
    const userProfile = profiles[0];

    console.log('📋 Profile found:', !!userProfile);
    if (userProfile) {
      console.log('👑 Admin status:', userProfile.isAdmin);
    }

    // Check if user is admin
    if (!userProfile?.isAdmin) {
      console.log('❌ User is not admin, redirecting to home');
      return NextResponse.redirect(new URL('/', request.url));
    }

    console.log('✅ User is admin, allowing access');
    // If we get here, the user is authenticated and is admin
    return NextResponse.next();
  } catch (error) {
    console.error('❌ Authentication error:', error);
    // Redirect to home on any error
    return NextResponse.redirect(new URL('/', request.url));
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
