import { NextRequest, NextResponse } from 'next/server';
import { adminDB } from '@/lib/instant-admin';

export async function GET(req: NextRequest) {
  try {
    console.log('GET /api/admin/users - Fetching all users');
    
    // Get InstantDB session token from headers (passed from client auth)
    const sessionToken = req.headers.get('x-instant-token');

    if (!sessionToken) {
      return NextResponse.json({ error: 'Unauthorized - No token provided' }, { status: 401 });
    }

    // Verify the session with InstantDB
    const authResult = await adminDB.auth.verifyToken(sessionToken);
    
    if (!authResult) {
      return NextResponse.json({ error: 'Unauthorized - Invalid session' }, { status: 401 });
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

    // Check if user is admin
    if (!userProfile?.isAdmin) {
      return NextResponse.json({ error: 'Unauthorized - Admin access required' }, { status: 401 });
    }

    // Get all users from InstantDB
    const allUsers = await adminDB.query({
      profiles: {}
    });

    const users = (allUsers as any).profiles || [];

    console.log(`✅ Found ${users.length} users`);

    return NextResponse.json({ users });
  } catch (error) {
    console.error('❌ Error fetching users:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
