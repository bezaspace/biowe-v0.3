"use server";

import { NextRequest, NextResponse } from 'next/server';
import { adminDB } from '@/lib/instant-admin';
import { isAdmin } from '@/lib/admin';
import { Order, UpdateOrderStatusRequest } from '@/types';

// GET - Fetch single order
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    console.log(`GET /api/orders/${params.id} - Fetching order from InstantDB`);
    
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

    const userId = user.id;
    const orderId = params.id;

    // Query for the specific order
    const data = await adminDB.query({
      orders: {
        [orderId]: {}
      }
    });

    // Check if order exists
    if (!data.orders || !data.orders[orderId]) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const order = { id: orderId, ...data.orders[orderId] } as Order;

    // Check if user owns this order or is admin
    const admin = await isAdmin(userId);
    if (!admin && order.userId !== userId) {
      return NextResponse.json({ error: 'Forbidden - You can only view your own orders' }, { status: 403 });
    }

    console.log(`✅ Found order: ${order.orderNumber}`);

    return NextResponse.json({ order });
  } catch (error) {
    console.error('❌ Error fetching order:', error);
    return NextResponse.json({ error: 'Failed to fetch order' }, { status: 500 });
  }
}

// PUT - Update order status (Admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    console.log(`PUT /api/orders/${params.id} - Updating order status`);
    
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Verify token and check admin
    const token = authHeader.split(' ')[1];
    const user = await adminDB.auth.verifyToken(token);
    
    if (!user) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const admin = await isAdmin(user.id);
    if (!admin) {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 });
    }

    const orderId = params.id;
    const body: UpdateOrderStatusRequest = await request.json();

    // Validate status
    const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'];
    if (!validStatuses.includes(body.status)) {
      return NextResponse.json({ error: 'Invalid order status' }, { status: 400 });
    }

    // Check if order exists
    const existingData = await adminDB.query({
      orders: {
        [orderId]: {}
      }
    });

    if (!existingData.orders || !existingData.orders[orderId]) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const currentOrder = { id: orderId, ...existingData.orders[orderId] } as Order;
    const now = Date.now();

    // Prepare update data
    const updateData: any = {
      status: body.status,
      updatedAt: now,
    };

    // Add optional fields
    if (body.adminNotes !== undefined) {
      updateData.adminNotes = body.adminNotes;
    }
    if (body.trackingNumber !== undefined) {
      updateData.trackingNumber = body.trackingNumber;
    }
    if (body.estimatedDelivery !== undefined) {
      updateData.estimatedDelivery = body.estimatedDelivery;
    }

    // Set timestamp fields based on status changes
    if (body.status === 'confirmed' && currentOrder.status !== 'confirmed') {
      updateData.confirmedAt = now;
    }
    if (body.status === 'shipped' && currentOrder.status !== 'shipped') {
      updateData.shippedAt = now;
    }
    if (body.status === 'delivered' && currentOrder.status !== 'delivered') {
      updateData.deliveredAt = now;
    }

    // Update payment status based on order status
    if (body.status === 'confirmed' || body.status === 'processing') {
      updateData.paymentStatus = 'paid';
    } else if (body.status === 'cancelled' || body.status === 'refunded') {
      updateData.paymentStatus = 'refunded';
    }

    // Update the order
    await adminDB.transact([
      adminDB.tx.orders[orderId].update(updateData)
    ]);

    console.log(`✅ Order ${orderId} updated to status: ${body.status}`);

    // Fetch updated order
    const updatedData = await adminDB.query({
      orders: {
        [orderId]: {}
      }
    });

    const updatedOrder = { id: orderId, ...updatedData.orders[orderId] } as Order;

    return NextResponse.json({ 
      order: updatedOrder,
      message: `Order status updated to ${body.status}` 
    });

  } catch (error) {
    console.error('❌ Error updating order:', error);
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }
}

// DELETE - Cancel order (User can cancel pending orders, Admin can delete any)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    console.log(`DELETE /api/orders/${params.id} - Processing order cancellation/deletion`);
    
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

    const userId = user.id;
    const orderId = params.id;

    // Get the order
    const existingData = await adminDB.query({
      orders: {
        [orderId]: {}
      }
    });

    if (!existingData.orders || !existingData.orders[orderId]) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const order = { id: orderId, ...existingData.orders[orderId] } as Order;
    const admin = await isAdmin(userId);

    // Check permissions
    if (!admin && order.userId !== userId) {
      return NextResponse.json({ error: 'Forbidden - You can only cancel your own orders' }, { status: 403 });
    }

    // Users can only cancel pending orders, admins can delete any
    if (!admin && order.status !== 'pending') {
      return NextResponse.json({ 
        error: 'You can only cancel orders that are still pending' 
      }, { status: 400 });
    }

    if (admin) {
      // Admin can delete the order completely (soft delete by setting status to cancelled)
      await adminDB.transact([
        adminDB.tx.orders[orderId].update({
          status: 'cancelled',
          paymentStatus: 'refunded',
          updatedAt: Date.now(),
          adminNotes: (order.adminNotes || '') + '\n[Admin deleted order]'
        })
      ]);
      console.log(`✅ Order ${orderId} deleted by admin`);
      return NextResponse.json({ message: 'Order deleted successfully' });
    } else {
      // User cancels the order (update status)
      await adminDB.transact([
        adminDB.tx.orders[orderId].update({
          status: 'cancelled',
          paymentStatus: 'refunded',
          updatedAt: Date.now(),
        })
      ]);
      console.log(`✅ Order ${orderId} cancelled by user`);
      return NextResponse.json({ message: 'Order cancelled successfully' });
    }

  } catch (error) {
    console.error('❌ Error deleting/cancelling order:', error);
    return NextResponse.json({ error: 'Failed to process request' }, { status: 500 });
  }
}