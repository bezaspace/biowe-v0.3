"use server";

import { NextRequest, NextResponse } from 'next/server';
import { adminDB } from '@/lib/instant-admin';
import { isAdmin } from '@/lib/admin';
import { Order } from '@/types';

// GET - Fetch orders for a specific user
export async function GET(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  try {
    console.log(`GET /api/orders/user/${params.userId} - Fetching user orders from InstantDB`);
    
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Verify token
    const token = authHeader.split(' ')[1];
    const user = await adminDB.auth.verifyToken(token);
    
    if (!user) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const requestingUserId = user.id;
    const targetUserId = params.userId;

    // Check if user is requesting their own orders or is admin
    const admin = await isAdmin(requestingUserId);
    if (!admin && requestingUserId !== targetUserId) {
      return NextResponse.json({ 
        error: 'Forbidden - You can only view your own order history' 
      }, { status: 403 });
    }

    // Get query parameters for filtering and pagination
    const url = new URL(request.url);
    const status = url.searchParams.get('status');
    const limit = parseInt(url.searchParams.get('limit') || '20');
    const offset = parseInt(url.searchParams.get('offset') || '0');

    // Build query for InstantDB
    const queryData: any = {
      orders: {
        $: {
          where: { userId: targetUserId }
        }
      }
    };

    // Add status filter if provided
    if (status) {
      queryData.orders.$.where.status = status;
    }

    // Execute query
    const data = await adminDB.query(queryData);
    const { orders } = data;

    // Convert to array and apply sorting (InstantDB doesn't have server-side sorting)
    let ordersArray = Object.entries(orders || {}).map(([id, orderData]) => ({
      ...orderData,
      id
    })) as Order[];

    // Sort by createdAt descending
    ordersArray.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    // Apply pagination
    const total = ordersArray.length;
    const paginatedOrders = ordersArray.slice(offset, offset + limit);

    // Calculate pagination info
    const hasMore = offset + limit < total;
    const page = Math.floor(offset / limit) + 1;
    const totalPages = Math.ceil(total / limit);

    console.log(`✅ Found ${paginatedOrders.length} orders (page ${page}/${totalPages})`);

    return NextResponse.json({
      orders: paginatedOrders,
      pagination: {
        total,
        page,
        totalPages,
        limit,
        offset,
        hasMore,
      },
    });

  } catch (error) {
    console.error('❌ Error fetching user orders:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}