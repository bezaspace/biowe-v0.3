import { NextRequest, NextResponse } from 'next/server';
import { getAllUsers, getCurrentUser, updateUserAdminStatus } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    // Check if current user is admin
    const currentUser = await getCurrentUser();
    if (!currentUser || !currentUser.isAdmin) {
      return NextResponse.json(
        { error: 'Unauthorized - Admin access required' },
        { status: 401 }
      );
    }

    // Get all users
    const users = await getAllUsers();

    return NextResponse.json({
      users,
      total: users.length
    });

  } catch (error) {
    console.error('Get users error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    // Check if current user is admin
    const currentUser = await getCurrentUser();
    if (!currentUser || !currentUser.isAdmin) {
      return NextResponse.json(
        { error: 'Unauthorized - Admin access required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { uid, isAdmin } = body;

    if (!uid || typeof isAdmin !== 'boolean') {
      return NextResponse.json(
        { error: 'User ID and admin status are required' },
        { status: 400 }
      );
    }

    // Update user admin status
    const success = await updateUserAdminStatus(uid, isAdmin);
    if (!success) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: `User ${isAdmin ? 'promoted to' : 'removed from'} admin`,
      uid,
      isAdmin
    });

  } catch (error) {
    console.error('Update user admin status error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}