import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    console.log('GET /api/admin/users - Fetching all users');
    
    // Use our working custom authentication system
    const user = await requireAdmin();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized - Admin access required' }, { status: 401 });
    }

    // Import getAllUsers from our auth library to get all users
    const { getAllUsers } = await import('@/lib/auth');
    const users = await getAllUsers();

    console.log(`✅ Found ${users.length} users`);

    return NextResponse.json({ users });
  } catch (error) {
    console.error('❌ Error fetching users:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
