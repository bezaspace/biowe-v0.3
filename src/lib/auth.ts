import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import { adminDB } from '@/lib/instant-admin';

// User interface for auth functions
interface AuthUser {
  uid: string;
  email: string;
  displayName: string;
  isAdmin: boolean;
}

// Get current user from session token
export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    // Get session token from cookies
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get('instant_token')?.value;

    if (!sessionToken) {
      return null;
    }

    // Verify the session with InstantDB
    const authResult = await adminDB.auth.verifyToken(sessionToken);
    
    if (!authResult) {
      return null;
    }

    // Get user's profile to check admin status
    const userProfiles = await adminDB.query({
      profiles: {
        $: {
          where: { uid: authResult.id }
        }
      }
    });

    const profiles = (userProfiles as any).profiles || [];
    const userProfile = profiles[0];

    return {
      uid: authResult.id,
      email: authResult.email || '',
      displayName: authResult.email || '',
      isAdmin: userProfile?.isAdmin || false
    };
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
}

// Require admin authentication
export async function requireAdmin(): Promise<AuthUser | null> {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return null;
    }

    if (!user.isAdmin) {
      return null;
    }

    return user;
  } catch (error) {
    console.error('Error requiring admin:', error);
    return null;
  }
}

// Export adminDB for use in other files
export { adminDB };
